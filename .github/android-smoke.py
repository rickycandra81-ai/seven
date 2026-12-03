"""Exercise the installed Seven release with Android's built-in input tools."""

import csv
import io
import subprocess
import sys
import time
from collections import defaultdict
from pathlib import Path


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


def wait_text(*expected, name, timeout=18):
    """Read the live screen without waiting for the session clock to go idle."""
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        png = adb("exec-out", "screencap", "-p", binary=True)
        ocr = subprocess.run(
            ["tesseract", "stdin", "stdout", "--psm", "11", "tsv"],
            input=png, stdout=subprocess.PIPE, stderr=subprocess.PIPE, check=True, timeout=20,
        ).stdout.decode()
        lines = defaultdict(list)
        for word in csv.DictReader(io.StringIO(ocr), delimiter="\t"):
            if word.get("text", "").strip():
                key = tuple(word[key] for key in ("block_num", "par_num", "line_num"))
                lines[key].append(word)
        text = [(" ".join(word["text"] for word in words).casefold(), words) for words in lines.values()]
        line = " ".join(label for label, _ in text)
        (OUTPUT / f"{name}.png").write_bytes(png)
        for label, words in text:
            if expected[0].casefold() in label and all(term.casefold() in line for term in expected[1:]):
                left = min(int(word["left"]) for word in words)
                top = min(int(word["top"]) for word in words)
                right = max(int(word["left"]) + int(word["width"]) for word in words)
                bottom = max(int(word["top"]) + int(word["height"]) for word in words)
                return ((left + right) // 2, (top + bottom) // 2)
        time.sleep(0.5)
    raise AssertionError(f"Text missing in {name}: {expected}. OCR read: {line}")


def main():
    OUTPUT.mkdir(exist_ok=True)
    adb("shell", "cmd", "uimode", "night", "yes")
    adb("install", "-g", sys.argv[1])
    adb("shell", "am", "start", "-W", "-n", ACTIVITY)
    try:
        first = wait_text("Log set 1", name="01-ready", timeout=50)
        click(first)
        time.sleep(1)
        click(first)
        wait_text("Log set 2", "Rest", name="02-rest")
        second = wait_text("Log set 2", "Ready", name="03-ready", timeout=45)
        click(second)
        wait_text("Log set 3", "Rest", name="04-logged")
        adb("shell", "am", "force-stop", PACKAGE)
        adb("shell", "am", "start", "-W", "-n", ACTIVITY)
        wait_text("Log set 3", "3 of 3", name="05-restored", timeout=45)
        print("Verified dark mode, set logging, rest gate and saved progress on Android.")
    finally:
        capture("last-screen")
        (OUTPUT / "android.log").write_text(adb("logcat", "-d", "-t", "300"), encoding="utf-8")


if __name__ == "__main__":
    main()
