# /// script
# requires-python = ">=3.9"
# dependencies = ["pillow>=10.1"]
# ///
"""Combine two browser screenshots at their original resolution."""

import argparse
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFont


def label_font(size, custom):
    if custom:
        return ImageFont.truetype(custom, size)
    for name in ("Arial Bold.ttf", "arialbd.ttf", "DejaVuSans-Bold.ttf", "LiberationSans-Bold.ttf"):
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default(size=size)


def compose(images, labels, layout, scale, font):
    padding, gap, label_height = 24 * scale, 32 * scale, 36 * scale
    width = max(image.width for image in images)
    if layout == "auto":
        layout = "row" if width <= 520 * scale else "column"
    row = layout == "row"
    if any(font.getlength(label) > width for label in labels):
        raise ValueError("Use shorter labels or capture more context.")

    heights = [image.height + label_height for image in images]
    content_width = 2 * width + gap if row else width
    content_height = max(heights) if row else sum(heights) + gap
    canvas = Image.new("RGB", (content_width + 2 * padding, content_height + 2 * padding), "#f2f2f2")
    draw = ImageDraw.Draw(canvas, "RGBA")
    radius = 8 * scale
    x = y = padding
    for image, label, height in zip(images, labels, heights):
        draw.text((x, y + 10 * scale), label, font=font, anchor="lm", fill="#444e5b")
        top = y + label_height
        draw.rounded_rectangle(
            (x - scale, top - scale, x + image.width + scale - 1, top + image.height + scale - 1),
            radius + scale, fill=(15, 23, 42, 15),
        )

        # Antialias the corners without resampling the screenshot.
        mask = Image.new("L", (image.width * 2, image.height * 2))
        ImageDraw.Draw(mask).rounded_rectangle(
            (0, 0, mask.width - 1, mask.height - 1), radius * 2, fill=255,
        )
        mask = mask.resize(image.size, Image.Resampling.LANCZOS)
        canvas.paste(image, (x, top), ImageChops.multiply(mask, image.getchannel("A")))
        if row:
            x += width + gap
        else:
            y += height + gap
    return canvas


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before", type=Path)
    parser.add_argument("after", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--labels", nargs=2, default=("Before", "After"))
    parser.add_argument("--layout", choices=("auto", "row", "column"), default="auto")
    parser.add_argument("--scale", type=int, choices=(1, 2, 3, 4), default=2,
                        help="Screenshot pixels per CSS pixel, used to scale the frame and labels")
    parser.add_argument("--font", help="Path to a font supporting the label language")
    args = parser.parse_args()
    if args.output.suffix.lower() != ".png":
        parser.error("Output must be a PNG file.")
    if args.output.resolve() in (args.before.resolve(), args.after.resolve()):
        parser.error("Output must differ from both inputs.")
    try:
        with Image.open(args.before) as before, Image.open(args.after) as after:
            images = [before.convert("RGBA"), after.convert("RGBA")]
        font = label_font(16 * args.scale, args.font)
        result = compose(images, args.labels, args.layout, args.scale, font)
        result.save(args.output, format="PNG")
    except (OSError, ValueError, Image.DecompressionBombError) as error:
        parser.error(str(error))


if __name__ == "__main__":
    main()
