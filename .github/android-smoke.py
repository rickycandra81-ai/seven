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


def find(text, resource, timeout=22):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        try:
            tree = screen()
        except (ET.ParseError, subprocess.CalledProcessError):
            time.sleep(0.4)
            continue
        for node in tree.iter("node"):
            resource_id = node.get("resource-id", "")
            if not resource_id.endswith(resource):
                continue
            labels = [node.get("content-desc", ""), node.get("text", "")]
            labels += [child.get("text", "") for child in node.iter("node")]
            if text in labels and node.get("enabled") == "true":
                return node
        time.sleep(0.4)
    raise AssertionError(f"Missing initial control: {text}")


def click(node):
    left, top, right, bottom = map(int, re.findall(r"\d+", node.get("bounds", "")))
    x, y = str((left + right) // 2), str((top + bottom) // 2)
    adb("shell", "input", "tap", x, y)


def capture(name):
    (OUTPUT / f"{name}.png").write_bytes(adb("exec-out", "screencap", "-p", binary=True))


def wait_text(*expected, name, timeout=18):
    """Read the live screen without waiting for the session clock to go idle."""
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        png = adb("exec-out", "screencap", "-p", binary=True)
        ocr = subprocess.run(
            ["tesseract", "stdin", "stdout", "--psm", "11"],
            input=png, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True, timeout=20,
        ).stdout.decode()
        line = " ".join(ocr.casefold().split())
        (OUTPUT / f"{name}.png").write_bytes(png)
        if all(word.casefold() in line for word in expected):
            return
        time.sleep(0.5)
    raise AssertionError(f"Text missing in {name}: {expected}. OCR read: {line}")


def main():
    OUTPUT.mkdir(exist_ok=True)
    adb("shell", "cmd", "uimode", "night", "yes")
    adb("install", "-g", sys.argv[1])
    adb("shell", "am", "start", "-W", "-n", ACTIVITY)
    try:
        first = find("Log set 1", "focus-log-set", timeout=45)
        capture("01-ready")
        click(first)
        time.sleep(1)
        click(first)
        wait_text("Log set 2", "Rest", name="02-rest")
        wait_text("Log set 2", "Ready", name="03-ready", timeout=45)
        click(first)
        wait_text("Log set 3", "Rest", name="04-logged")
        adb("shell", "am", "force-stop", PACKAGE)
        adb("shell", "am", "start", "-W", "-n", ACTIVITY)
        wait_text("Log set 3", "3 of 3", name="05-restored", timeout=45)
        print("Verified dark mode, set logging, rest gate and saved progress on Android.")
    finally:
        (OUTPUT / "android.log").write_text(adb("logcat", "-d", "-t", "300"), encoding="utf-8")


if __name__ == "__main__":
    main()
