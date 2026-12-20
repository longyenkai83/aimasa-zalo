import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { LIBRARY_WAIT_MS, QR_WAIT_MS, withLongQrWait } from "./qr-wait.js";

function recordTimers() {
    const original = globalThis.setTimeout;
    const seen = [];
    const fake = (_fn, ms) => {
        seen.push(ms);
        return 0;
    };
    globalThis.setTimeout = fake;
    return { seen, fake, undo: () => (globalThis.setTimeout = original) };
}

test("only the library's QR timer is stretched, once, and setTimeout is restored", async () => {
    const t = recordTimers();
    try {
        await withLongQrWait(async () => {
            setTimeout(() => {}, 50);
            setTimeout(() => {}, LIBRARY_WAIT_MS);
            assert.equal(globalThis.setTimeout, t.fake);
            setTimeout(() => {}, LIBRARY_WAIT_MS);
        });
        assert.deepEqual(t.seen, [50, QR_WAIT_MS, LIBRARY_WAIT_MS]);
    } finally {
        t.undo();
    }
});

test("setTimeout is restored when the sign-in fails before the code appears", async () => {
    const t = recordTimers();
    try {
        await assert.rejects(
            withLongQrWait(async () => {
                throw new Error("no code");
            }),
            /no code/,
        );
        assert.equal(globalThis.setTimeout, t.fake);
    } finally {
        t.undo();
    }
});

test("the installed zca-js still uses the timer this module stretches", () => {
    const entry = createRequire(import.meta.url).resolve("zca-js");
    const root = entry.slice(0, entry.lastIndexOf("zca-js") + "zca-js".length);
    const source = readFileSync(join(root, "dist", "apis", "loginQR.js"), "utf8");
    assert.equal(source.split(`}, ${LIBRARY_WAIT_MS});`).length - 1, 1, dirname(entry));
});
