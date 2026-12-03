"""Exercise the installed Seven release with Android's built-in input tools."""

import io
import subprocess
import sys
import time
from pathlib import Path
from PIL import Image, ImageOps, ImageStat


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
        print("Verified dark mode, set logging, rest gate and saved progress on Android.")
    finally:
        capture("last-screen")
        (OUTPUT / "android.log").write_text(adb("logcat", "-d", "-t", "300"), encoding="utf-8")


if __name__ == "__main__":
    main()
