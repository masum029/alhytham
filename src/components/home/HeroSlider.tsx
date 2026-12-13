"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Messages, SliderSlide } from "@/types/content";

export default function HeroSlider({
  slides,
  messages,
}: {
  slides: SliderSlide[];
  messages: Messages["home"];
}) {
  const [activeSlide, setActiveSlide] = useState(0);

  useEffect(() => {
    if (
      slides.length < 2 ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(
      () => setActiveSlide((current) => (current + 1) % slides.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, [slides.length]);

  if (slides.length === 0) return null;
  const slide = slides[activeSlide];
  const imagePath = (image: string) =>
    image.startsWith("/") ? image : `/${image}`;

  return (
    <section className="reference-slider" aria-label={messages.sliderLabel}>
      <div className="reference-hero-image">
        {slides.map((item, index) => (
          <div
            key={item.id}
            className={
              index === activeSlide
                ? "hero-bg-layer is-active"
                : "hero-bg-layer"
            }
            style={{
              backgroundImage: `linear-gradient(90deg, rgba(3,35,27,.72) 0%, rgba(3,35,27,.36) 45%, rgba(3,35,27,.05) 100%), url("${imagePath(item.image)}")`,
            }}
            aria-hidden="true"
          />
        ))}
        <div className="reference-hero-content" key={activeSlide}>
          <span className="reference-eyebrow">{slide.eyebrow}</span>
          <h1>{slide.title}</h1>
          <p>{slide.description}</p>
          <Link className="button button-primary" href={slide.primaryLink}>
            {slide.primaryLabel} ↗
          </Link>
        </div>
        <div className="reference-slider-controls">
          <button
            type="button"
            aria-label={messages.previousSlide}
            onClick={() =>
              setActiveSlide(
                (current) => (current - 1 + slides.length) % slides.length,
              )
            }
          >
            ‹
          </button>
          {slides.map((item, index) => (
            <button
              key={item.id}
              type="button"
              className={index === activeSlide ? "active" : ""}
              aria-label={`${messages.slide} ${index + 1}`}
              onClick={() => setActiveSlide(index)}
            />
          ))}
          <button
            type="button"
            aria-label={messages.nextSlide}
            onClick={() =>
              setActiveSlide((current) => (current + 1) % slides.length)
            }
          >
            ›
          </button>
        </div>
        <div className="hero-scroll-hint">
          <span />
          {messages.scrollHint}
        </div>
      </div>
    </section>
  );
}
