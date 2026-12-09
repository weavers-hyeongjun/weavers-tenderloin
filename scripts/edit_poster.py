"""Edit an existing poster image with Gemini, keeping everything else.

Usage: python3 scripts/edit_poster.py <input.png> <output.png> "<instruction>" [aspect_ratio, default 16:9]
"""
import base64, json, os, sys, urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gemini-nano-banana-3"

def load_key():
    key = os.environ.get("GOOGLE_API_KEY")
    if not key:
        for line in (ROOT / ".env").read_text().splitlines():
            if line.startswith("GOOGLE_API_KEY="):
                key = line.split("=", 1)[1].strip().strip('"\'')
    return key

src, out, instruction = Path(sys.argv[1]), Path(sys.argv[2]), sys.argv[3]
aspect = sys.argv[4] if len(sys.argv) > 4 else "16:9"
body = {
    "contents": [{"parts": [
        {"inline_data": {"mime_type": "image/png", "data": base64.b64encode(src.read_bytes()).decode()}},
        {"text": instruction},
    ]}],
    "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": aspect}},
}
req = urllib.request.Request(
    f"https://generativelanguage.googleapis.com/v1beta/models/{MODEL}:generateContent",
    data=json.dumps(body).encode(),
    headers={"Content-Type": "application/json", "x-goog-api-key": load_key()},
)
try:
    resp = json.load(urllib.request.urlopen(req, timeout=300))
except urllib.error.HTTPError as e:
    sys.exit(f"HTTP {e.code}: {e.read().decode()[:1000]}")
for part in resp["candidates"][0]["content"]["parts"]:
    data = part.get("inlineData") or part.get("inline_data")
    if data:
        out.write_bytes(base64.b64decode(data["data"]))
        print(f"saved {out}")
        break
else:
    sys.exit("no image in response: " + json.dumps(resp)[:1000])
