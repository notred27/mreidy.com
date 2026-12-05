import { useEffect, useRef, useState } from 'react';

import './SkeletonImg.css';

// Stands in until there is a real source, so the box is there from the first paint
const BLANK = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

/**
 * An <img> that shimmers until it has loaded. The shimmer is the element's own
 * background, so the page's CSS has to give it a size before the file arrives
 */
export default function SkeletonImg({ src, alt = '', className = '', onLoad, onError, ...props }) {
    const ref = useRef(null);
    // The source that has finished, so a new one starts out loading again
    const [doneSrc, setDoneSrc] = useState(null);
    const isLoading = !src || doneSrc !== src;

    // A cached image can finish before React is listening
    useEffect(() => {
        if (src && ref.current?.complete) setDoneSrc(src);
    }, [src]);

    return (
        <img
            {...props}
            alt={alt}
            key={src} // a fresh element, so the previous picture doesn't linger
            ref={ref}
            src={src || BLANK}
            className={[className, isLoading && 'img-skeleton'].filter(Boolean).join(' ') || undefined}
            onLoad={e => {
                if (!src) return;
                setDoneSrc(src);
                onLoad?.(e);
            }}
            // A failed image stops shimmering and shows its alt text
            onError={e => {
                setDoneSrc(src);
                onError?.(e);
            }}
        />
    );
}
