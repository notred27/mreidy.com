// Carousel.js
import { useState } from "react";
import "./Carousel.css";

export default function Carousel({ items }) {
  // Internal hook
  const useCarousel = (length) => {
    const [current, setCurrent] = useState(0);

    const next = () => setCurrent((prev) => (prev + 1) % length);
    const prev = () => setCurrent((prev) => (prev - 1 + length) % length);
    const goTo = (index) => {
      if (index >= 0 && index < length) setCurrent(index);
    };

    return { current, next, prev, goTo };
  };

  const { current, next, prev, goTo } = useCarousel(items.length);

  return (
    <div className="carousel">
      <div className="carousel-inner">
        {items.map((item, index) => (
          <div
            key={index}
            className={`carousel-item ${index === current ? "active" : ""}`}
          >
            {item}
          </div>
        ))}
      </div>

      <div className="carousel-controls">
        <button className="carousel-button prev" onClick={prev}>
          &#10094;
        </button>

        <div className="carousel-dots">
          {items.map((_, index) => (
            <span
              key={index}
              className={`dot ${index === current ? "active" : ""}`}
              onClick={() => goTo(index)}
            />
          ))}
        </div>

        <button className="carousel-button next" onClick={next}>
          &#10095;
        </button>
      </div>
    </div>
  );
}
