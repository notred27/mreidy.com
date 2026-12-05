import { useEffect, useRef } from 'react';

import { toBayer } from '../../assets/toBayer';

// Sensor pixels across the photo. Few enough that the pattern stays visible
const COLUMNS = 185;

/** A photo drawn entirely as an RGGB Bayer mosaic. */
export default function MosaicPhoto({ src, alt, className }) {
    const canvasRef = useRef(null);

    useEffect(() => {
        let cancelled = false;
        const img = new Image();
        img.onload = () => {
            const canvas = canvasRef.current;
            const ctx = canvas?.getContext('2d', { willReadFrequently: true });
            if (cancelled || !ctx) return;

            canvas.width = COLUMNS;
            canvas.height = Math.round(COLUMNS * img.naturalHeight / img.naturalWidth);
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            ctx.putImageData(toBayer(ctx.getImageData(0, 0, canvas.width, canvas.height)), 0, 0);
        };
        img.src = src;
        return () => { cancelled = true; };
    }, [src]);

    // The starting size matches the photo's shape, so the layout doesn't jump on load
    return <canvas ref={canvasRef} className={className} width={COLUMNS} height={90} role="img" aria-label={alt} />;
}
