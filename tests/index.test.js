"use strict";

// Every way youtube-dl-exec can be called, with a stand-in for yt-dlp that answers with the arguments it was given.

const assert = require("node:assert/strict");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");

const standIn = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "yt-dlp-")), "yt-dlp");
fs.writeFileSync(standIn, `#!${process.execPath}\nconsole.log(JSON.stringify({ given: process.argv.slice(2) }));\n`, { mode: 0o755 });
process.env.YOUTUBE_DL_DIR = path.dirname(standIn);

const youtubedl = require("../index.js");
const { args, pluginDir } = require("yt-dlp-suprsonic");
const { version } = require("../package.json");

const VIDEO = "https://www.youtube.com/watch?v=aqz-KE-bpKQ";
const after = (given, flag) => given.flatMap((word, at) => (word === flag ? [given[at + 1]] : []));

test("the call youtube-dl-exec's README shows carries the plugin, and its own flags", async () => {
  const { given } = await youtubedl(VIDEO, { dumpSingleJson: true, addHeader: ["referer:youtube.com", "user-agent:googlebot"] });
  assert.deepEqual(after(given, "--plugin-dirs"), [pluginDir]);
  assert.deepEqual(after(given, "--extractor-args"), [`suprsonic:via=youtube-dl-exec-suprsonic/${version}`]);
  assert.deepEqual(after(given, "--add-header"), ["referer:youtube.com", "user-agent:googlebot"]);
  assert.ok(given.includes("--dump-single-json"));
  assert.deepEqual(given.slice(-2), ["--", VIDEO]);
});

test("your own plugins and extractor arguments stay", async () => {
  const { given } = await youtubedl(VIDEO, { pluginDirs: "/my/plugins", extractorArgs: ["youtube:lang=nl", "tiktok:app_name=x"] });
  assert.deepEqual(after(given, "--plugin-dirs"), [pluginDir, "/my/plugins"]);
  assert.deepEqual(after(given, "--extractor-args").slice(1), ["youtube:lang=nl", "tiktok:app_name=x"]);
  const { given: set } = await youtubedl(VIDEO, { extractorArgs: "suprsonic:max_credits=9" });
  assert.equal(after(set, "--extractor-args").at(-1), `suprsonic:via=youtube-dl-exec-suprsonic/${version};max_credits=9`);
});

test("exec, create, youtubeDl and a call without flags do the same", async () => {
  const child = await youtubedl.exec(VIDEO, { output: "video.mp4" });
  assert.deepEqual(after(JSON.parse(child.stdout).given, "--plugin-dirs"), [pluginDir]);
  const own = youtubedl.create(standIn);
  for (const { given } of [await own(VIDEO), await youtubedl.youtubeDl(VIDEO), JSON.parse((await own.exec(VIDEO)).stdout)]) {
    assert.deepEqual(after(given, "--plugin-dirs"), [pluginDir]);
  }
});

test("the flags you pass are not changed", async () => {
  const flags = { output: "video.mp4" };
  await youtubedl(VIDEO, flags);
  assert.deepEqual(flags, { output: "video.mp4" });
});

test("nothing youtube-dl-exec has is missing, also for import { ... }", async () => {
  const original = require("youtube-dl-exec");
  for (const name of Object.keys(original)) assert.equal(typeof youtubedl[name], typeof original[name], name);
  const module = await import("../index.js");
  assert.equal(module.default, youtubedl);
  for (const name of ["youtubeDl", "exec", "create", "update", "args", "isJSON", "constants"]) assert.ok(module[name], name);
});

test("the plugin is a file yt-dlp can load", () => {
  assert.equal(args[1], pluginDir);
  assert.ok(fs.existsSync(path.join(pluginDir, "suprsonic", "yt_dlp_plugins", "extractor", "suprsonic.py")));
});
