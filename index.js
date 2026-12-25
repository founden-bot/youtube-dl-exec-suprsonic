"use strict";

// The functions of youtube-dl-exec. yt-dlp is asked first, as always; a video the site refuses this machine comes through
// Suprsonic's API, with the key in SUPRSONIC_API_KEY.

const youtubedl = require("youtube-dl-exec");
const { withSuprsonic } = require("yt-dlp-suprsonic");
const { version } = require("./package.json");

const { args, constants, isJSON, update } = youtubedl;
const run = withSuprsonic(youtubedl, `youtube-dl-exec-suprsonic/${version}`);

module.exports = run;
module.exports.youtubeDl = run;
module.exports.exec = run.exec;
module.exports.create = run.create;
module.exports.update = update;
module.exports.args = args;
module.exports.isJSON = isJSON;
module.exports.constants = constants;
