/**
 * Keeps one color channel per pixel in an RGGB pattern, the way a camera
 * sensor records a frame before interpolation. Changes `frame` in place.
 */
export function toBayer(frame) {
    for (let y = 0; y < frame.height; y++) {
        for (let x = 0; x < frame.width; x++) {
            // RGGB: red on even/even, blue on odd/odd, green elsewhere
            const channel = (x % 2) + (y % 2);
            const i = (y * frame.width + x) * 4;
            for (let c = 0; c < 3; c++) {
                if (c !== channel) frame.data[i + c] = 0;
            }
        }
    }
    return frame;
}
