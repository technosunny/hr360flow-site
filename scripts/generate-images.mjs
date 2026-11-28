// One-off: generates the site's atmosphere photos with fal.ai and saves them
// into public/images. Run locally with FAL_KEY in .env (never shipped to the
// browser):  npm run images  [-- name1 name2]   (no args = all missing)
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const root = new URL("..", import.meta.url).pathname;
const env = Object.fromEntries(
  readFileSync(join(root, ".env"), "utf8")
    .split("\n")
    .filter((l) => l.includes("="))
    .map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1).trim()])
);
const KEY = process.env.FAL_KEY || env.FAL_KEY;
if (!KEY) throw new Error("FAL_KEY missing in .env");

const MODEL = "fal-ai/flux-pro/v1.1";
const STYLE =
  "documentary photograph, natural available light, candid, shot on 35mm, " +
  "realistic Indian workplace, no text, no logos, no watermark, muted true-to-life colours";

const SHOTS = {
  clinic:
    "A young Indian nurse in pale blue scrubs at the reception desk of a small neighbourhood clinic in Delhi, early morning, glancing at her smartphone to mark her shift start, patients' chairs in soft focus behind",
  field:
    "An Indian field sales executive in a checked shirt standing beside his parked scooter outside a busy kirana store in a Jaipur market lane, looking at his phone, late morning sun, shallow depth of field",
  warehouse:
    "Shift change at an Indian logistics warehouse in Gurugram, workers in high-visibility vests walking in past tall pallet racks, one woman holding up her phone, wide shot, overhead industrial lights",
  retail:
    "A smiling young Indian woman shop assistant in a teal polo shirt standing inside a bright tidy clothing store at opening time, holding her phone up as she starts her shift, folded shirts on wooden shelves behind, plain walls with no signage, warm morning light through the glass door",
  lab:
    "A cheerful Indian phlebotomist in a crisp white lab coat carrying a blue sample collection bag, walking up the stairs of a residential apartment block in Bengaluru, bright morning daylight, green plants on the landing, no face mask",
  hero:
    "Wide establishing shot of a bright, airy modern Indian office floor in the morning, large windows with soft sunlight, white and pale lavender tones, plants, a few people walking far in the background, very shallow depth of field, strongly out of focus bokeh, minimal and calm, lots of empty light space in the upper half",
  office:
    "An Indian HR manager in her thirties at a desk in a modest bright office, reviewing a team attendance sheet on a laptop with a cup of chai beside it, colleagues blurred in background",
};

const want = process.argv.slice(2);
const outDir = join(root, "public", "images");
mkdirSync(outDir, { recursive: true });

for (const [name, prompt] of Object.entries(SHOTS)) {
  const file = join(outDir, `${name}.jpg`);
  if (want.length ? !want.includes(name) : existsSync(file)) continue;
  process.stdout.write(`generating ${name}… `);
  const r = await fetch(`https://fal.run/${MODEL}`, {
    method: "POST",
    headers: { Authorization: `Key ${KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      prompt: `${prompt}. ${STYLE}`,
      image_size: name === "hero" ? "landscape_16_9" : "landscape_4_3",
      num_images: 1,
      output_format: "jpeg",
      safety_tolerance: "2",
    }),
  });
  if (!r.ok) {
    console.log(`failed ${r.status}: ${(await r.text()).slice(0, 200)}`);
    continue;
  }
  const { images } = await r.json();
  const img = await fetch(images[0].url);
  writeFileSync(file, Buffer.from(await img.arrayBuffer()));
  console.log("saved");
}
