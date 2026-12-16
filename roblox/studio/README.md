# 3D Shorts renderer

Run from this folder. Needs Node, Playwright with Chromium, ffmpeg and Python.

    npm i
    pip install kokoro-onnx soundfile numpy
    # voice model: kokoro-v1.0.onnx (save as kokoro.onnx) and voices-v1.0.bin (save as voices.bin)
    # from https://github.com/thewh1teagle/kokoro-onnx/releases/tag/model-files-v1.0
    mkdir -p out
    python3 audio.py                   # voice, music and timing for every story
    node render.js button_guard        # writes out/button_guard.mp4
    node render.js button_guard stills # one still per sentence, for checking

Add a story: its lines in stories.json, a mood and sound cues in audio.py, and a scene file <name>.js.
