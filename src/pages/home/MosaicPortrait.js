import { useEffect, useRef, useState } from 'react';

import { toBayer } from '../../assets/toBayer';
import '../../components/SkeletonImg.css';

// The photo is shown in a 3:4 frame. The square inspection window covers SIZE of
// the frame's width, and is sampled at CELLS x CELLS
const RATIO = 3 / 4;
const SIZE = 0.32;
const CELLS = 40;
const STEP = 0.02;

const clampX = v => Math.min(1 - SIZE, Math.max(0, v));
const clampY = v => Math.min(1 - SIZE * RATIO, Math.max(0, v));

/**
 * Photo with a movable window showing the same pixels as an RGGB Bayer
 * mosaic, the way a camera sensor records them before interpolation.
 */
export default function MosaicPortrait({ src, alt }) {
    const imgRef = useRef(null);
    const canvasRef = useRef(null);
    const boxRef = useRef(null);
    const grabRef = useRef({ x: 0, y: 0 });
    const pointerRef = useRef(null); // the one pointer that is dragging
    const [pos, setPos] = useState({ x: 0.38, y: 0.3 });
    const [isReady, setIsReady] = useState(false);

    useEffect(() => {
        if (imgRef.current?.complete) setIsReady(true);
    }, []);

    useEffect(() => {
        const img = imgRef.current;
        const ctx = canvasRef.current?.getContext('2d', { willReadFrequently: true });
        if (!isReady || !ctx) return;

        // Map the window from the frame back to the source, matching the CSS
        // `object-fit: cover; object-position: top center`. The frame is 1 wide
        const w = img.naturalWidth;
        const h = img.naturalHeight;
        const scale = Math.max(1 / w, 1 / RATIO / h);
        const offsetX = (1 - w * scale) / 2;
        const side = SIZE / scale;
        ctx.clearRect(0, 0, CELLS, CELLS);
        ctx.drawImage(img, (pos.x - offsetX) / scale, pos.y / RATIO / scale, side, side, 0, 0, CELLS, CELLS);

        ctx.putImageData(toBayer(ctx.getImageData(0, 0, CELLS, CELLS)), 0, 0);
    }, [isReady, pos]);

    // Pointer position as a fraction of the frame
    const toFraction = e => {
        const box = boxRef.current.getBoundingClientRect();
        return { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height };
    };

    // Remember where the window was grabbed, so it doesn't jump to center on the pointer
    const grab = e => {
        // A second finger or another mouse button doesn't take over a drag
        if (pointerRef.current !== null || e.button !== 0) return;
        pointerRef.current = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
        const point = toFraction(e);
        grabRef.current = { x: point.x - pos.x, y: point.y - pos.y };
    };

    const moveTo = e => {
        const point = toFraction(e);
        setPos({ x: clampX(point.x - grabRef.current.x), y: clampY(point.y - grabRef.current.y) });
    };

    const release = e => {
        if (pointerRef.current === e.pointerId) pointerRef.current = null;
    };

    const handleKeyDown = e => {
        const delta = {
            ArrowLeft: [-STEP, 0], ArrowRight: [STEP, 0],
            ArrowUp: [0, -STEP], ArrowDown: [0, STEP],
        }[e.key];
        if (!delta) return;
        e.preventDefault();
        setPos(p => ({ x: clampX(p.x + delta[0]), y: clampY(p.y + delta[1]) }));
    };

    return (
        <figure className="sensor-photo">
            <div className="sensor-box" ref={boxRef}>
                <img
                    ref={imgRef}
                    src={src}
                    alt={alt}
                    className={`sensor-img${isReady ? '' : ' img-skeleton'}`}
                    onLoad={() => setIsReady(true)}
                />
                <button
                    type="button"
                    className="loupe"
                    aria-label="Sensor view. Drag or use the arrow keys to move it"
                    style={{ left: `${pos.x * 100}%`, top: `${pos.y * 100}%`, width: `${SIZE * 100}%` }}
                    onPointerDown={grab}
                    onPointerMove={e => pointerRef.current === e.pointerId && moveTo(e)}
                    // Fires after a release and after a cancelled gesture alike
                    onLostPointerCapture={release}
                    onKeyDown={handleKeyDown}
                >
                    <canvas ref={canvasRef} width={CELLS} height={CELLS} />
                </button>
            </div>
            <figcaption>
                <span className="pixel-tile" aria-hidden="true" />
                Drag the square to see how a camera sensor records color
            </figcaption>
        </figure>
    );
}
