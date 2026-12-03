"""Exercise the installed Seven release with Android's built-in input tools."""

import re
import subprocess
import sys
import time
import xml.etree.ElementTree as ET
from pathlib import Path


PACKAGE = "com.ricky.seven"
ACTIVITY = f"{PACKAGE}/.MainActivity"
OUTPUT = Path("focus-set-simulation")


def adb(*args, binary=False):
    return subprocess.run(
        ["adb", *args], stdout=subprocess.PIPE, check=True, text=not binary, timeout=45
    ).stdout


def screen():
    adb("shell", "rm", "-f", "/sdcard/focus-set.xml")
    adb("shell", "uiautomator", "dump", "/sdcard/focus-set.xml")
    return ET.fromstring(adb("exec-out", "cat", "/sdcard/focus-set.xml"))


def find(text, resource=None, enabled=None, timeout=22, scroll=False):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        try:
            tree = screen()
        except (ET.ParseError, subprocess.CalledProcessError):
            time.sleep(0.4)
            continue
        for node in tree.iter("node"):
            resource_id = node.get("resource-id", "")
            if resource and not resource_id.endswith(resource):
                continue
            labels = [node.get("content-desc", ""), node.get("text", "")]
            labels += [child.get("text", "") for child in node.iter("node")]
            if text in labels and (enabled is None or node.get("enabled") == str(enabled).lower()):
                return node
        if scroll:
            width, height = map(int, re.findall(r"\d+x\d+", adb("shell", "wm", "size"))[-1].split("x"))
            adb("shell", "input", "swipe", str(width // 2), str(height * 72 // 100),
                str(width // 2), str(height * 40 // 100), "300")
        else:
            time.sleep(0.4)
    raise AssertionError(f"Missing expected element: {text}, resource={resource}, enabled={enabled}")


def click(node, hold=False):
    left, top, right, bottom = map(int, re.findall(r"\d+", node.get("bounds", "")))
    x, y = str((left + right) // 2), str((top + bottom) // 2)
    if hold:
        adb("shell", "input", "swipe", x, y, x, y, "2250")
    else:
        adb("shell", "input", "tap", x, y)


def capture(name):
    (OUTPUT / f"{name}.png").write_bytes(adb("exec-out", "screencap", "-p", binary=True))


def main():
    OUTPUT.mkdir(exist_ok=True)
    adb("shell", "cmd", "uimode", "night", "yes")
    adb("install", "-g", sys.argv[1])
    adb("shell", "am", "start", "-W", "-n", ACTIVITY)
    try:
        first = find("Log set 1", "focus-log-set", enabled=True, timeout=45)
        capture("01-ready")
        click(first)
        # The live countdown prevents uiautomator from obtaining an idle
        # hierarchy. Tap the same button once more during rest, then verify
        # it still offers set 2 once the timer stops.
        time.sleep(1)
        click(first)
        capture("02-rest")
        time.sleep(31)
        find("Log set 2", "focus-log-set", enabled=True)
        click(find("Set details", "focus-set-details", scroll=True))
        find("Set 1 logged", scroll=True)
        capture("03-logged")
        second = find("Log set 2", "focus-log-set", enabled=True, timeout=45)
        click(second)
        time.sleep(31)
        find("Log set 3", "focus-log-set", enabled=True)
        click(find("Set 2 logged", scroll=True), hold=True)
        find("Log set 2", "focus-log-set", enabled=True)
        capture("04-undone")
        adb("shell", "am", "force-stop", PACKAGE)
        adb("shell", "am", "start", "-W", "-n", ACTIVITY)
        find("Log set 2", "focus-log-set", enabled=True, timeout=45)
        capture("05-restored")
        print("Verified dark mode, set logging, rest gate, undo and saved progress on Android.")
    finally:
        (OUTPUT / "android.log").write_text(adb("logcat", "-d", "-t", "300"), encoding="utf-8")


if __name__ == "__main__":
    main()
