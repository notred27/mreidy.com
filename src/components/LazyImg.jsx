import { useEffect, useState } from "react";
import { loadImage } from "../assets/loadImage";
import SkeletonImg from "./SkeletonImg.jsx";

/** An image from assets/images/webP, fetched by file name. */
export default function LazyImg({ imageKey, alt = "", style = {}, className = "", isBackgroundFilled = false, skeleton = true }) {
	const [src, setSrc] = useState(null);
	const [hasFailed, setHasFailed] = useState(false);

	useEffect(() => {
		let cancelled = false;
		setSrc(null);
		setHasFailed(false);

		loadImage(imageKey)
			.then((resolved) => {
				if (!cancelled) setSrc(resolved);
			})
			.catch((err) => {
				console.error(err);
				if (!cancelled) setHasFailed(true);
			});

		return () => {
			cancelled = true;
		};
	}, [imageKey]);

	const imgProps = {
		loading: "lazy",
		decoding: "async",
		style,
		className: [isBackgroundFilled && "noise-window", className].filter(Boolean).join(" "),
	};

	return (
		<div className="lazyimg-wrap" style={style}>
			{skeleton && !hasFailed
				? <SkeletonImg src={src} alt={alt} {...imgProps} />
				: (src || hasFailed) && <img src={src ?? undefined} alt={alt} {...imgProps} />}
		</div>
	);
}
