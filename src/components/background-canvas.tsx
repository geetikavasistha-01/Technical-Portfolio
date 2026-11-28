"use client";

import dynamic from "next/dynamic";

const InkRidges = dynamic(() => import("@/components/ui/ink-ridges"), {
  ssr: false,
});

const FlickeringGrid = dynamic(
  () =>
    import("@/components/magicui/flickering-grid").then(
      (mod) => mod.FlickeringGrid
    ),
  { ssr: false }
);

export function BackgroundCanvas() {
  return (
    <>
      <div
        className="pointer-events-none fixed inset-0 z-0 opacity-30 dark:opacity-45 print:hidden"
        aria-hidden="true"
      >
        <InkRidges
          className="h-full w-full bg-background text-foreground"
          sun={true}
          sunColor="#e06d2b"
          moon={false}
          layers={4}
          seed={7}
          horizon={0.62}
          mist={0.6}
          drift={0.05}
          parallax={0.03}
          paintIn={2400}
          scrollDepth={0.35}
          glow={0.45}
          clouds={0.35}
          birds={5}
          birdsEvery={14}
          dprCap={1}
          grain={0.3}
        />
      </div>
      <div className="pointer-events-none fixed inset-x-0 top-0 h-[110px] overflow-hidden z-0 print:hidden">
        <FlickeringGrid
          className="h-full w-full opacity-40"
          squareSize={2}
          gridGap={3}
          color="#5cb88a"
          maxOpacity={0.22}
          style={{
            maskImage: "linear-gradient(to bottom, black, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, black, transparent)",
          }}
        />
      </div>
    </>
  );
}
