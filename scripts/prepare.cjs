const {execFileSync} = require('node:child_process');
const {relative} = require('node:path');

// A workspace install links the CLI before its declarations have been built.
// Let the workspace build handle ordering. Standalone and Git installs need lib/ now.
const prefix = process.env.npm_config_local_prefix;
if (!prefix || !relative(prefix, process.cwd())) {
    execFileSync(process.execPath, [process.env.npm_execpath, 'run', 'build'], {stdio: 'inherit'});
}
