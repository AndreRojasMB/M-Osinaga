from __future__ import annotations

import argparse
import json
import math
import shutil
from pathlib import Path

import cv2
from PIL import Image


DEFAULT_SOURCES = (
    ("rom2", Path("public/assets/video-scroll/rom2.mp4"), 96),
    ("rom5", Path("public/assets/video-scroll/rom5.mp4"), 64),
)


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Extract optimized web frames for scroll-driven canvas sequences.")
    parser.add_argument("--root", type=Path, default=Path.cwd(), help="Project root.")
    parser.add_argument("--max-width", type=int, default=1280, help="Maximum output frame width.")
    parser.add_argument("--quality", type=int, default=78, help="WEBP quality, 1-100.")
    parser.add_argument("--keep", action="store_true", help="Keep existing output folders.")
    return parser.parse_args()


def extract_sequence(root: Path, name: str, source: Path, target_count: int, max_width: int, quality: int, keep: bool):
    source_path = root / source
    output_dir = root / "public/assets/video-scroll/frames" / name

    if not source_path.exists():
        raise FileNotFoundError(f"Missing source video: {source_path}")

    if output_dir.exists() and not keep:
        shutil.rmtree(output_dir)
    output_dir.mkdir(parents=True, exist_ok=True)

    capture = cv2.VideoCapture(str(source_path))
    if not capture.isOpened():
        raise RuntimeError(f"Could not open video: {source_path}")

    total_frames = int(capture.get(cv2.CAP_PROP_FRAME_COUNT))
    fps = capture.get(cv2.CAP_PROP_FPS) or 0
    width = int(capture.get(cv2.CAP_PROP_FRAME_WIDTH))
    height = int(capture.get(cv2.CAP_PROP_FRAME_HEIGHT))
    duration = total_frames / fps if fps else 0

    if total_frames <= 0:
        raise RuntimeError(f"Could not read frame count from: {source_path}")

    requested = min(target_count, total_frames)
    indices = sorted({math.floor(i * (total_frames - 1) / max(requested - 1, 1)) for i in range(requested)})

    frame_paths: list[str] = []
    output_width = width
    output_height = height

    for output_index, frame_index in enumerate(indices):
        capture.set(cv2.CAP_PROP_POS_FRAMES, frame_index)
        ok, frame = capture.read()
        if not ok:
            continue

        frame = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
        image = Image.fromarray(frame)

        if image.width > max_width:
            ratio = max_width / image.width
            output_width = max_width
            output_height = round(image.height * ratio)
            image = image.resize((output_width, output_height), Image.Resampling.LANCZOS)
        else:
            output_width = image.width
            output_height = image.height

        file_name = f"frame-{output_index + 1:04d}.webp"
        frame_file = output_dir / file_name
        image.save(frame_file, "WEBP", quality=quality, method=6)
        frame_paths.append(f"/assets/video-scroll/frames/{name}/{file_name}")

    capture.release()

    manifest = {
        "name": name,
        "source": f"/{source.as_posix().removeprefix('public/')}",
        "frameCount": len(frame_paths),
        "width": output_width,
        "height": output_height,
        "fps": fps,
        "duration": duration,
        "frames": frame_paths,
    }

    manifest_path = output_dir / "manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2), encoding="utf-8")
    return manifest


def main() -> None:
    args = parse_args()
    root = args.root.resolve()

    manifests = [
        extract_sequence(root, name, source, count, args.max_width, args.quality, args.keep)
        for name, source, count in DEFAULT_SOURCES
    ]

    index_path = root / "public/assets/video-scroll/frames/manifest.json"
    index_path.parent.mkdir(parents=True, exist_ok=True)
    index_path.write_text(json.dumps({"sequences": manifests}, indent=2), encoding="utf-8")

    for manifest in manifests:
        print(
            f"{manifest['name']}: {manifest['frameCount']} frames, "
            f"{manifest['width']}x{manifest['height']}, {manifest['duration']:.2f}s"
        )


if __name__ == "__main__":
    main()
