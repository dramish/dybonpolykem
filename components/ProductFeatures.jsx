import React from "react";
import { productTextDev } from "@/lib/constants";

export default function ProductFeatures() {
  return (
    <section>
      <h2>{productTextDev.heading}</h2>
      <ul>
        {productTextDev.bulletPoints.map((point, idx) => (
          <li key={idx}>{point}</li>
        ))}
      </ul>
    </section>
  );
}
