// What the packages that start yt-dlp from Node bring home from this machine: eight public videos, each saved as a file, as
// their READMEs show and then with the plugin. Run by hand on cloud servers (.github/workflows/measure.yml).
import { appendFileSync, mkdtempSync, readdirSync, statSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
const require = createRequire(import.meta.url);
const { YtDlp } = await import("ytdlp-nodejs");
const YTDlpWrap = require("yt-dlp-wrap").default;
const youtubedl = require("youtube-dl-exec");
const withPlugin = require("../");
const { args } = require("yt-dlp-suprsonic");

const VIDEOS = ["jNQXAC9IVRw", "aqz-KE-bpKQ", "dQw4w9WgXcQ", "k5Z7sFwFF7Q", "UF8uR6Z6KLc", "arj7oStGLkU", "YE7VzlLtp-4", "LXb3EKWsInQ"];
const link = (id) => `https://www.youtube.com/watch?v=${id}`;
const always = process.argv.includes("--always") ? ["suprsonic:mode=always"] : []; // to try the plugin where YouTube lets you in

// One file with picture and sound, about 360p, or the two apart: whatever the video has. Node reads YouTube's player script.
const CHOICE = ["-f", "b/bv*+ba", "-S", "res:360", "--js-runtimes", "node"];
const FLAGS = { format: "b/bv*+ba", formatSort: "res:360", jsRuntimes: "node", ...(always.length ? { extractorArgs: always } : {}) };
const MORE = [...CHOICE, ...always.flatMap((said) => ["--extractor-args", said])];

const wrap = new YTDlpWrap(youtubedl.constants.YOUTUBE_DL_PATH);
const nodejs = new YtDlp({ binaryPath: youtubedl.constants.YOUTUBE_DL_PATH });

const WAYS = {
  "youtube-dl-exec": (id, output) => youtubedl(link(id), { ...FLAGS, output }),
  "yt-dlp-wrap": (id, output) => wrap.execPromise([link(id), ...CHOICE, "-o", output]),
  "ytdlp-nodejs": (id, output) => nodejs.execAsync(link(id), { rawArgs: [...CHOICE, "-o", output] }),
};
if (process.env.SUPRSONIC_API_KEY) {
  WAYS["youtube-dl-exec-suprsonic"] = (id, output) => withPlugin(link(id), { ...FLAGS, output });
  WAYS["yt-dlp-wrap with yt-dlp-suprsonic"] = (id, output) => wrap.execPromise([...args, link(id), ...MORE, "-o", output]);
  WAYS["ytdlp-nodejs with yt-dlp-suprsonic"] = (id, output) => nodejs.execAsync(link(id), { rawArgs: [...args, ...MORE, "-o", output] });
}

const only = process.argv.slice(2).filter((word) => !word.startsWith("--"));
const rows = [];
for (const [name, get] of Object.entries(WAYS)) {
  if (only.length && !only.includes(name)) continue;
  const answers = await Promise.all(VIDEOS.slice(0, process.argv.includes("--one") ? 1 : 8).map(async (id) => {
    const folder = mkdtempSync(join(tmpdir(), "video-"));
    let said = "";
    try {
      await get(id, join(folder, "video.%(ext)s"));
    } catch (e) {
      said = String(e?.stderr || e?.message || e);
    }
    if (readdirSync(folder).some((file) => /\.(mp4|webm|mkv|m4a)$/.test(file) && statSync(join(folder, file)).size > 50_000)) return "arrived";
    return (said.split("\n").find((line) => line.includes("ERROR")) || said || "no file").replace(/\s+/g, " ").slice(0, 170);
  }));
  console.log(`${answers.filter((a) => a === "arrived").length} of ${answers.length}  ${name}  ${JSON.stringify(answers)}`);
  rows.push(`| ${name} | ${answers.filter((a) => a === "arrived").length} |`);
}
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, `| Package | Arrived, of 8 |\n|---|---|\n${rows.join("\n")}\n`);
process.exit(0);
