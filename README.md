# youtube-dl-exec-suprsonic

[youtube-dl-exec](https://www.npmjs.com/package/youtube-dl-exec), also on servers YouTube blocks.

```
ERROR: [youtube] jNQXAC9IVRw: Sign in to confirm you're not a bot. Use --cookies-from-browser or --cookies ...
```

Your app works on your laptop and then says this on AWS, Google Cloud, Railway, Render, a VPS or a CI machine, because YouTube turns
away the addresses of cloud servers. Change one line, and the rest of your code stays as it is:

```diff
- const youtubedl = require("youtube-dl-exec");
+ const youtubedl = require("youtube-dl-exec-suprsonic");
```

```js
const youtubedl = require("youtube-dl-exec-suprsonic"); // or: import youtubedl from "youtube-dl-exec-suprsonic"

await youtubedl("https://www.youtube.com/watch?v=aqz-KE-bpKQ", { format: "b", output: "video.mp4" });
```

yt-dlp is asked first, as always, and what it gets by itself is free. When YouTube refuses it, the same video comes through
[Suprsonic's video download API](https://suprsonic.ai/apis/video-download?utm_source=youtube-dl-exec&utm_medium=readme), and yt-dlp
saves it as if it had fetched it itself: same file name, same `format`, same post-processing. There are no cookies, no account that can
be banned and no proxy to look after.

## Install

```bash
npm install youtube-dl-exec-suprsonic
export SUPRSONIC_API_KEY=omk_...
```

A key comes with 25 free credits, enough for 8 videos, and needs no card:
[get a key](https://suprsonic.ai/get-api-key?utm_source=youtube-dl-exec&utm_medium=readme). It brings `youtube-dl-exec` 3.1 along, which
needs Python 3.11 or newer on Linux and macOS, as before.

## What works on a server

On 25 December 2026 we asked for eight public YouTube videos from eight of GitHub's cloud machines, with the lines of each package's
README. [The runs are public](https://github.com/founden-bot/youtube-dl-exec-suprsonic/actions/workflows/measure.yml):

| Package | Videos that arrived, of 64 | What it said otherwise |
|---|---|---|
| `youtube-dl-exec` 3.1 | 8, the same one on each machine | Sign in to confirm you're not a bot |
| `youtube-dl-exec-suprsonic` | 64 | |

On a home connection YouTube is less strict, and yt-dlp gets most videos by itself. Those stay free with this package too.

## What is the same

Everything: `youtubedl(url, flags, options)`, `youtubedl.exec`, `create`, `update`, `args`, `isJSON`, `constants`, the TypeScript types
and the `YOUTUBE_DL_*` variables. Calls go to youtube-dl-exec itself, with a yt-dlp plugin added to the flags. Your own `pluginDirs` and
`extractorArgs` stay.

With `dumpSingleJson: true` you get the answer you know. For a video YouTube refused, `url` is the address of the finished MP4, which
works for an hour.

## What it costs

| | |
|---|---|
| A video yt-dlp gets by itself, or one that does not arrive | nothing |
| A video, whatever its length (up to 12 hours and 2 GB) | 3 credits |
| Its sound only (`format: "ba"` or `extractAudio: true`) | 2 credits |
| The same file again within an hour | nothing |

500 credits are $9 once, and do not expire: about 166 videos. Monthly plans bring a video to about $0.03
([prices](https://suprsonic.ai/plans?utm_source=youtube-dl-exec&utm_medium=readme)). To set a limit for one call, pass
`extractorArgs: "suprsonic:max_credits=9"`.

## Good to know

- If you pass an `env` of your own in `options`, pass `SUPRSONIC_API_KEY` along in it.
- When a video cannot come, the error is youtube-dl-exec's own, and its `stderr` says why: no key yet, no credits left, or a video that is
  private or gone.
- On AWS Lambda or Vercel, where a yt-dlp binary is hard to bring along, take
  [ytdl-core-suprsonic](https://www.npmjs.com/package/ytdl-core-suprsonic): no Python, no FFmpeg, no binary.
- You use `yt-dlp-wrap`, `ytdlp-nodejs` or `child_process`?
  [yt-dlp-suprsonic](https://www.npmjs.com/package/yt-dlp-suprsonic) does the same there.
- Only a video a site refused has its address sent to Suprsonic, with your key. Download only what you have the right to. The sites' own
  terms apply to you.
- Also for TikTok, Instagram, Facebook, X and Vimeo.
- Not affiliated with youtube-dl-exec, yt-dlp or YouTube. Made by
  [Suprsonic](https://suprsonic.ai/?utm_source=youtube-dl-exec&utm_medium=readme); questions to support@suprsonic.ai or the
  [issues](https://github.com/founden-bot/youtube-dl-exec-suprsonic/issues).

MIT license.

## Live Browser Tools, Agent Skills & Hugging Face Spaces

Try Suprsonic capabilities directly in your browser (25 free credits on signup, no card; failed calls cost $0; keyless x402 & Stripe MPP available from `$0.01-$0.18/call`):

- **Video & Audio:** [TikTok Downloader](https://suprsonic.ai/tiktok-video-downloader), [Facebook Downloader](https://suprsonic.ai/facebook-video-downloader), [Video Clipper](https://suprsonic.ai/video-clipper), [SRT/VTT Subtitle Generator](https://suprsonic.ai/subtitle-generator), [Video to Frames](https://suprsonic.ai/video-to-frames), [Audio Transcriber](https://suprsonic.ai/audio-transcriber), [Ad Breakdown](https://suprsonic.ai/ad-breakdown)
- **Web Data & Enrichment:** [Email Verifier](https://suprsonic.ai/email-verifier), [Work Email Finder](https://suprsonic.ai/email-finder), [Phone Validator](https://suprsonic.ai/phone-validator), [Google Maps Scraper](https://suprsonic.ai/google-maps-scraper), [Company Enrichment](https://suprsonic.ai/company-enrichment), [Website Screenshot](https://suprsonic.ai/website-screenshot)
- **Document AI & Media:** [Invoice OCR Parser](https://suprsonic.ai/invoice-parser), [Background Remover](https://suprsonic.ai/background-remover), [File Converter](https://suprsonic.ai/file-converter), [JSON Extractor](https://suprsonic.ai/json-extractor)
- **Ecosystem:** [14 Agent Skills](https://github.com/founden-bot/suprsonic-skills) | [20 Live Hugging Face Spaces](https://huggingface.co/suprsonic) | [n8n Verified Node & 9 Blueprints](https://github.com/founden-bot/n8n-suprsonic-workflows)
