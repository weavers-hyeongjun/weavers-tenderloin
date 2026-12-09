"""Turn the poster into an animated GIF with GPT Image 2.6.

Usage: python3 scripts/animate_poster.py [output.gif] [--generate]

Tries /v1/images/edits with public/images/poster.png first so the existing poster is kept.
If the API rejects GIF output on edits (it is documented as generations-only),
falls back to /v1/images/generations using the prompt in docs/poster-prompt.md.
"""
import base64, json, os, re, sys, urllib.error, urllib.request, uuid
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
MODEL = "gpt-image-2.6-sunburst"
FRAMES = 12
FRAME_MS = 150
SIZE = "768x768"

ANIMATION = """
ANIMATION (seamless looping GIF, keep the composition, characters, colors and text identical in every frame):
- The title neon sign flickers like a real old neon sign: "위버스" and "의 밤" mostly stay lit but
  briefly dim and buzz; "안심" in orange-pink flickers off and back on once or twice per loop,
  with the glow on the surroundings dimming along with it. The date line stays steadily lit.
- The chef keeps the same gentle smile looking at the camera while his hands slice the beef
  tenderloin: the cleaver lifts, cuts down through the meat, and a new medium-rare slice falls
  onto the board. The motion repeats smoothly so the last frame leads back into the first.
- Steam from the meat and the candle flames move gently.
- The camera does not move. The Korean text must stay spelled exactly the same in every frame.
"""


def load_key():
    key = os.environ.get("OPENAI_API_KEY")
    if not key:
        for line in (ROOT / ".env").read_text().splitlines():
            if line.startswith("OPENAI_API_KEY="):
                key = line.split("=", 1)[1].strip().strip('"\'')
    return key


def post(url, data, content_type):
    req = urllib.request.Request(url, data=data, headers={
        "Authorization": f"Bearer {load_key()}", "Content-Type": content_type})
    try:
        return json.load(urllib.request.urlopen(req, timeout=600))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f"HTTP {e.code}: {e.read().decode()[:1500]}")


def edit(prompt):
    fields = {"model": MODEL, "prompt": prompt, "output_format": "gif", "size": SIZE,
              "frame_count": str(FRAMES), "frame_duration_ms": str(FRAME_MS)}
    b = uuid.uuid4().hex
    body = b"".join(
        f'--{b}\r\nContent-Disposition: form-data; name="{k}"\r\n\r\n{v}\r\n'.encode()
        for k, v in fields.items())
    body += (f'--{b}\r\nContent-Disposition: form-data; name="image"; filename="poster.png"\r\n'
             "Content-Type: image/png\r\n\r\n").encode()
    body += (ROOT / "public/images/poster.png").read_bytes() + f"\r\n--{b}--\r\n".encode()
    return post("https://api.openai.com/v1/images/edits", body, f"multipart/form-data; boundary={b}")


def generate(prompt):
    body = {"model": MODEL, "prompt": prompt, "output_format": "gif", "size": SIZE,
            "frame_count": FRAMES, "frame_duration_ms": FRAME_MS}
    return post("https://api.openai.com/v1/images/generations",
                json.dumps(body).encode(), "application/json")


args = [a for a in sys.argv[1:] if not a.startswith("--")]
out = Path(args[0]) if args else ROOT / "public/images/poster.gif"

if "--generate" in sys.argv:
    resp = None
else:
    try:
        resp = edit("Animate this exact poster image as a looping GIF. Keep everything in the image "
                    "unchanged except the motion described below.\n" + ANIMATION)
        print("used /v1/images/edits")
    except RuntimeError as e:
        print("edits failed, falling back to generations:", e)
        resp = None

if resp is None:
    base = re.search(r"## Prompt\s*```\n(.*?)```", (ROOT / "docs/poster-prompt.md").read_text(), re.S).group(1)
    base = base.replace("wide 16:9 hero poster", "square 1:1 hero poster")
    resp = generate(base + ANIMATION)
    print("used /v1/images/generations")

out.write_bytes(base64.b64decode(resp["data"][0]["b64_json"]))
print(f"saved {out}")
