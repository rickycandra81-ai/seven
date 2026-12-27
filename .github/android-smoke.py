"""Exercise the installed Seven release with Android's built-in input tools."""

import csv
import io
import json
import os
import re
import xml.etree.ElementTree as ET
import subprocess
import sys
import time
from pathlib import Path
from PIL import Image, ImageOps, ImageStat


os.environ["OMP_THREAD_LIMIT"] = "1"
PACKAGE = "com.ricky.seven"
ACTIVITY = f"{PACKAGE}/.MainActivity"
OUTPUT = Path("focus-set-simulation")


def adb(*args, binary=False):
    return subprocess.run(
        ["adb", *args], stdout=subprocess.PIPE, check=True, text=not binary, timeout=45
    ).stdout


def click(position):
    adb("shell", "input", "tap", *(str(value) for value in position))


def capture(name):
    (OUTPUT / f"{name}.png").write_bytes(adb("exec-out", "screencap", "-p", binary=True))


def wait_button(label, enabled, *, name, timeout=18):
    """Check the fixed footer on the Pixel 6 viewport without stopping its clock."""
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        png = adb("exec-out", "screencap", "-p", binary=True)
        (OUTPUT / f"{name}.png").write_bytes(png)
        screen = Image.open(io.BytesIO(png))
        width, height = screen.size
        box = (int(width * .31), int(height * .83), int(width * .90), int(height * .87))
        crop = screen.crop(box).convert("L")
        bright = ImageStat.Stat(crop).median[0] > 100
        contrast = crop.point(lambda value: 255 if (value > 95) == bright else 0)
        bitmap = io.BytesIO()
        ImageOps.expand(contrast, border=12, fill=255).save(bitmap, format="PNG")
        ocr = subprocess.run(
            ["tesseract", "stdin", "stdout", "--psm", "7"],
            input=bitmap.getvalue(), stdout=subprocess.PIPE, stderr=subprocess.PIPE,
            check=True, timeout=20,
        ).stdout.decode()
        text = " ".join(ocr.casefold().split())
        if label.casefold() in text and enabled == bright:
            return ((box[0] + box[2]) // 2, (box[1] + box[3]) // 2)
        time.sleep(0.5)
    raise AssertionError(f"Expected {label}, enabled={enabled}. OCR read: {text}; bright={bright}.")


def control(label, name, word):
    """Prefer accessible names. During a running clock Android may never report idle."""
    time.sleep(.65)
    capture(name)
    xml = "/sdcard/seven-smoke.xml"
    try:
        dump = adb("shell", "uiautomator", "dump", xml)
        if "dumped" in dump:
            for node in ET.fromstring(adb("exec-out", "cat", xml, binary=True)).iter("node"):
                if label.casefold() in (node.get("text", "").casefold(), node.get("content-desc", "").casefold()):
                    left, top, right, bottom = map(int, re.findall(r"\d+", node.get("bounds")))
                    if right > left and bottom > top:
                        return ((left + right)//2, (top + bottom)//2)
    except (ET.ParseError, subprocess.SubprocessError):
        pass
    screen = Image.open(OUTPUT / f"{name}.png").convert("L")
    for bitmap in (ImageOps.invert(screen), screen):
        buf = io.BytesIO()
        bitmap.save(buf, format="PNG")
        result = subprocess.run(["tesseract", "stdin", "stdout", "--psm", "11", "tsv"],
                                input=buf.getvalue(), capture_output=True, check=True, timeout=20)
        lines = result.stdout.decode().splitlines()
        for row in csv.DictReader(lines, delimiter="\t", quoting=csv.QUOTE_NONE):
            if row["text"] and row["text"].casefold().strip(".:+") == word.casefold():
                return (int(row["left"]) + int(row["width"])//2, int(row["top"]) + int(row["height"])//2)
    raise AssertionError(f"{name}: missing {label}")


def check_bonus():
    """Only in the disposable Actions emulator. Restore a full day awaiting Finish."""
    if not any(adb("shell", "getprop", k).strip() == "1" for k in ("ro.kernel.qemu","ro.boot.qemu")):
        raise AssertionError("Use a disposable emulator for the restore test")
    backup = OUTPUT / "seven-test.json"
    prog = {f"4-{i}": {"sets": 3, "reps": [10]*3, "kgs": [0]*3} for i in range(8)}
    for i in (8, 9):
        prog[f"4-{i}"] = {"sets": 3, "secs": [8]*3, "lv": 0}
    backup.write_text(json.dumps({"app":"seven", "v":4, "data":{
        "day":4, "prog":prog, "fours":{"4":[]}, "streak":2}}), encoding="utf-8")
    path = "/sdcard/Download/seven-test.json"
    adb("push", str(backup), path)
    adb("shell", "am", "broadcast", "-a", "android.intent.action.MEDIA_SCANNER_SCAN_FILE",
        "-d", "file:///storage/emulated/0/Download/seven-test.json")
    for _ in range(6):
        adb("shell", "input", "swipe", "520", "1850", "520", "400", "220")
    time.sleep(1)
    click(control("RESTORE", "22-import", "restore"))
    time.sleep(1)
    try:
        fixture = control("seven-test.json", "23-picker", "seven-test.json")
    except AssertionError:
        click(control("Show roots", "23-menu", "recent"))
        click(control("Downloads", "23-folder", "downloads"))
        fixture = control("seven-test.json", "23-downloads", "seven-test.json")
    click(fixture)
    click(control("Replace", "24-confirm", "replace"))
    time.sleep(3)
    click(control("TODAY", "25-today", "today"))
    # The pulsing Finish button keeps Android from going idle. Check the
    # cyan button in the middle of the Pixel 6 screen before tapping it.
    time.sleep(1)
    capture("26-finish")
    frame = Image.open(OUTPUT / "26-finish.png").convert("RGB")
    w, h = frame.size
    patch = frame.crop((int(.32*w), int(.46*h), int(.68*w), int(.52*h)))
    r, g, b = ImageStat.Stat(patch).median
    if not (r < 110 and g > 140 and b > 190):
        raise AssertionError("Day four did not show the floating Finish button")
    click((w//2, int(.49*h)))
    click(control("Optional L-sit", "27-optional", "optional"))
    click(control("Full L-sit", "28-tuck", "4"))
    control("Full L-sit", "29-selected", "full")
    start = control("Start · 5 sec countdown", "29-full", "start")
    click(start)
    time.sleep(1)
    capture("29-countdown")
    time.sleep(7)
    capture("30-timer")
    # Running changes the same fixed button to Stop & save. The next
    # assertion requires the resulting set, so a cancelled timer fails.
    click(start)
    control("SAVED SETS", "31-recorded", "saved")
    click(control("Done", "32-dismiss", "done"))
    wait_button("Log set 1", True, name="33-day-five")
    print("Verified full-day backup, optional L-sit countdown, saving a set and continuing.")


def main():
    OUTPUT.mkdir(exist_ok=True)
    adb("shell", "cmd", "uimode", "night", "yes")
    adb("install", "-g", sys.argv[1])
    adb("shell", "am", "start", "-W", "-n", ACTIVITY)
    try:
        first = wait_button("Log set 1", True, name="01-ready", timeout=50)
        click(first)
        time.sleep(1)
        click(first)
        wait_button("Log set 2", False, name="02-rest")
        second = wait_button("Log set 2", True, name="03-ready", timeout=45)
        click(second)
        wait_button("Log set 3", False, name="04-logged")
        adb("shell", "am", "force-stop", PACKAGE)
        adb("shell", "am", "start", "-W", "-n", ACTIVITY)
        wait_button("Log set 3", True, name="05-restored", timeout=45)
        click(control("EXERCISES", "06-active", "exercises"))
        click(control("Shoulders", "07-library", "shoulders"))
        click(control("Shoulder press", "08-shoulder", "press"))
        control("Target muscles", "09-guide", "muscles")
        click(control("Close", "10-demo", "close"))
        click(control("TODAY", "11-library-return", "today"))
        wait_button("Log set 3", True, name="12-untouched")
        click(control("Finish partial workout", "13-save", "partial"))
        click(control("Coaching a friend", "14-note", "coaching"))
        click(control("Lock Day 1", "15-teaching", "lock"))
        wait_button("Log set 1", True, name="16-next-day")
        adb("shell", "am", "force-stop", PACKAGE)
        adb("shell", "am", "start", "-W", "-n", ACTIVITY)
        wait_button("Log set 1", True, name="17-restored-day", timeout=45)
        click(control("PROGRESS", "18-progress", "progress"))
        control("Coaching a friend", "19-locked", "coaching")
        click(control("Set details", "20-summary", "details"))
        control("Pull up", "21-details", "pull")
        print("Verified guide during workout, locked partial, advance, teaching note and history.")
        check_bonus()
        print("Verified dark mode, set logging, rest gate and saved progress on Android.")
    finally:
        capture("last-screen")
        (OUTPUT / "android.log").write_text(adb("logcat", "-d", "-t", "300"), encoding="utf-8")


if __name__ == "__main__":
    main()
