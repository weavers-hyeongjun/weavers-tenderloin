"""Generate the landing page poster image with Gemini.

Usage: python3 scripts/generate_poster.py [output_path]
Reads the prompt from docs/poster-prompt.md and the chef reference from public/images/chef.png.
"""
import base64, json, os, re, sys, urllib.request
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

prompt = re.search(r"## Prompt\s*```\n(.*?)```", (ROOT / "docs/poster-prompt.md").read_text(), re.S).group(1)
chef = base64.b64encode((ROOT / "public/images/chef.png").read_bytes()).decode()
out = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "public/images/poster.png"

body = {
    "contents": [{"parts": [
        {"inline_data": {"mime_type": "image/png", "data": chef}},
        {"text": prompt},
    ]}],
    "generationConfig": {"responseModalities": ["IMAGE"], "imageConfig": {"aspectRatio": "16:9"}},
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
    if "text" in part:
        print("text:", part["text"])
else:
    sys.exit("no image in response: " + json.dumps(resp)[:1000])
