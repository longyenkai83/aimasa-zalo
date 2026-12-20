# Notice

aimasa-zalo is a copy of **javis-zalo 1.16.0** by blogminhquy, the Zalo command-line tool and MCP
server of [Javis OS](https://github.com/blogminhquy/javis-os), released under the MIT License.

- Original source: https://github.com/blogminhquy/javis-zalo (tag `v1.16.0`)
- Original license and copyright lines: kept unchanged in [LICENSE](LICENSE)
- Warning about the unofficial Zalo API: kept unchanged in [DISCLAIMER.md](DISCLAIMER.md)

The first commit of this repository is the original release, file for file, except for two lines of
`src/utils/proxy-helpers.test.js`: a proxy address with a user name and password in that test was
replaced by a made-up one. What was changed after it:

- the package is named `aimasa-zalo`; the commands `javis-zalo` and `zalo-agent` still run it, and
  `aimasa-zalo` was added as a third name;
- the repository address in `package.json` and the install line printed by `oa init` point to this
  repository;
- `package-lock.json` became `npm-shrinkwrap.json`, with versions updated to current security fixes. `npm ci` in a checkout
  installs exactly those versions. npm does not read this file when the package is installed from
  a tag tarball URL, so `package.json` now names the exact version of each of the nine direct
  dependencies. Their own dependencies can still resolve to newer versions, as in the original;
- the automatic release workflow was removed;
- since `v1.16.0-aimasa.2`, the QR sign-in waits as long as Zalo keeps a code alive (zca-js stops
  after 100 seconds, see `src/core/qr-wait.js`), and `login --json` prints `{"event":"scanned"}`
  when the phone has read the code.

The rest of the program (everything else under `src/`) is the original code.
The version in `package.json` stays `1.16.0`; releases of this repository are tagged
`v1.16.0-aimasa.N`.

Dependencies are installed from the npm registry under their own licenses (MIT, ISC, BSD and
similar). The personal-account features use [zca-js](https://github.com/RFS-ADRENO/zca-js).
