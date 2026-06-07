"use client";
import { Warp } from "@paper-design/shaders-react";

// Même shader que la marque mère, recoloré en vert et ralenti
// pour une atmosphère plus sereine (contexte mémoriel).
export default function WarpHero() {
  return (
    <div style={{ position: "absolute", inset: 0 }}>
      <Warp
        style={{ height: "100%", width: "100%" }}
        proportion={0.4}
        softness={1}
        distortion={0.18}
        swirl={0.8}
        swirlIterations={12}
        shape="checks"
        shapeScale={0.08}
        scale={1}
        rotation={0}
        speed={0.45}
        colors={["#1E6149", "#5BC091", "#2F8463", "#80D0A8"]}
      />
    </div>
  );
}
