"use client";

import { useState } from "react";
import type { DemoTestimonialItem } from "@/types/landing-page";

type TestimonialCarouselProps = {
  items: DemoTestimonialItem[];
};

export function TestimonialCarousel({ items }: TestimonialCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = items.length;

  if (total === 0) return null;

  const current = items[activeIndex];

  function showPrev() {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  }

  function showNext() {
    setActiveIndex((prev) => (prev + 1) % total);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext();
    }
  }

  return (
    <div
      className="lp-carousel"
      role="region"
      aria-roledescription="carrossel"
      aria-label="Relatos demonstrativos"
      onKeyDown={handleKeyDown}
    >
      <div className="lp-carousel__viewport" aria-live="polite">
        <figure className="lp-carousel__slide" key={current.id}>
          <span className="lp-carousel__tag">{current.resultTag}</span>
          <blockquote>“{current.quote}”</blockquote>
          <figcaption>
            <strong>{current.name}</strong>
            <span>{current.role}</span>
          </figcaption>
        </figure>
      </div>

      <div className="lp-carousel__controls">
        <button
          type="button"
          className="lp-carousel__btn"
          onClick={showPrev}
          aria-label="Relato anterior"
        >
          ← Anterior
        </button>

        <div className="lp-carousel__dots" role="group" aria-label="Selecionar relato">
          {items.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={`lp-carousel__dot ${
                index === activeIndex ? "lp-carousel__dot--active" : ""
              }`}
              aria-label={`Ver relato ${index + 1} de ${total}: ${item.name}`}
              aria-current={index === activeIndex ? "true" : undefined}
              onClick={() => setActiveIndex(index)}
            />
          ))}
        </div>

        <button
          type="button"
          className="lp-carousel__btn"
          onClick={showNext}
          aria-label="Próximo relato"
        >
          Próximo →
        </button>
      </div>
    </div>
  );
}
