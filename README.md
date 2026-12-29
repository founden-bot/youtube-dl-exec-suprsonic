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

500 credits are $9 once (~166 videos), valid for 12 months, 2,500 credits are $29 (~833 videos), and the
[Pro Annual Pass](https://suprsonic.ai/get-api-key?buy_pack=annual_pro_290&utm_source=youtube-dl-exec&utm_medium=readme) is $290 once
for 24,000 credits valid for 12 months (+17% bonus, ~8,000 videos, saving $58 vs 12 months of Pro). Monthly plans bring a video to about $0.03
([prices](https://suprsonic.ai/plans?utm_source=youtube-dl-exec&utm_medium=readme)). Try live without signing up in the
[Suprsonic API Playground](https://suprsonic.ai/playground?utm_source=youtube-dl-exec&utm_medium=readme) or read
[Developer Briefs](https://suprsonic.ai/briefs?utm_source=youtube-dl-exec&utm_medium=readme). To set a limit for one call, pass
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
