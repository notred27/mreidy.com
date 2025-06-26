import { useEffect, useState } from "react";
import { loadImage } from "../assets/loadImage";

export default function LazyImg({ imageKey, alt = "", style = {} }) {
  const [srcs, setSrcs] = useState(null);
  const [isFullLoaded, setIsFullLoaded] = useState(false);

  useEffect(() => {
    loadImage(imageKey).then(setSrcs).catch(console.error);
  }, [imageKey]);

  const previewSrc = `/placeholder/${imageKey}-small.png`; // assumes public/placeholder/...

  return (
    <div style={{ position: "relative" }}>
      {/* Blurred preview */}
      <img
        src={previewSrc}
        loading="eager"
        alt=""
        style={{
          ...style,
          filter: "blur(10px)",
          opacity: isFullLoaded ? 0 : 1,
          transition: "opacity 0.3s ease",
          position: "absolute",
          top: 0,
          left: 0,
          zIndex: 1,
        }}
      />

      {/* Full image */}
      {srcs && (

          <img
            src={srcs}
            alt={alt}
            loading="lazy"
            onLoad={() => setIsFullLoaded(true)}
            style={{
              ...style,
              opacity: isFullLoaded ? 1 : 0,
              transition: "opacity 0.4s ease",
              zIndex: 2,
              position: "relative",
            }}
          />

      )}
    </div>
  );
}
