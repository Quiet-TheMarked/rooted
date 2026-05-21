"use client";

import { useEffect, useRef, useState } from "react";

export default function Section({
  title,
  text,
  subtle = false,
  highlight = false,
}: any) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect(); // 👈 only trigger once
        }
      },
      {
        threshold: 0.2, // 👈 triggers when 20% visible
      }
    );

    if (ref.current) observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      className="mb-12"
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(40px)",
        transition: "all 0.6s ease-out",
      }}
    >
      <h2 className="text-sm font-medium text-gray-500 uppercase tracking-wide mb-3">
        {title}
      </h2>

      <p
        className={`text-lg leading-relaxed ${
          subtle
            ? "text-gray-500"
            : highlight
            ? "text-gray-900 font-medium"
            : "text-gray-700"
        }`}
      >
        {text}
      </p>
    </section>
  );
}