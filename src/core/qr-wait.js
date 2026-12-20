/**
 * How long a Zalo QR sign-in may take, scan and phone confirmation together.
 *
 * zca-js stops waiting 100 seconds after the code appears (a constant inside its loginQR), while Zalo keeps the
 * same code valid for 300 seconds. A phone that is slow to open the confirmation then confirms a sign-in nobody
 * waits for any more.
 */
export const LIBRARY_WAIT_MS = 100_000;
export const QR_WAIT_MS = 295_000;

/**
 * Run `login` with the library's QR timer stretched to QR_WAIT_MS. Only a timer of exactly LIBRARY_WAIT_MS is
 * touched, only once, and the real setTimeout is back as soon as that timer is set or `login` ends.
 * @param {function(): Promise<any>} login
 * @returns {Promise<any>}
 */
export async function withLongQrWait(login) {
    const real = globalThis.setTimeout;
    const restore = () => {
        if (globalThis.setTimeout === stretched) globalThis.setTimeout = real;
    };
    function stretched(fn, ms, ...args) {
        if (ms !== LIBRARY_WAIT_MS) return real(fn, ms, ...args);
        restore();
        return real(fn, QR_WAIT_MS, ...args);
    }
    globalThis.setTimeout = stretched;
    try {
        return await login();
    } finally {
        restore();
    }
}
