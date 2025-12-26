"use client";

import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "@/components/kibo-ui/marquee";

const items = [
  "Injection Molding",
  "PVC & Plastic Parts",
  "Custom Profiles",
  "Automotive Components",
  "Industrial Solutions",
  "High Precision Production",
  "ISO Certified Manufacturing",
];

function Row({ reverse = false }: { reverse?: boolean }) {
  return (
    <div
      className={reverse ? "[&_[data-marquee]]:animate-marquee-reverse" : ""}
    >
      <Marquee className="py-4">
        <MarqueeFade side="left" />
        <MarqueeFade side="right" />
        <MarqueeContent>
          {items.map((item, i) => (
            <MarqueeItem
              key={i}
              className="mx-6 text-lg font-semibold text-muted-foreground whitespace-nowrap"
            >
              {item}
            </MarqueeItem>
          ))}
        </MarqueeContent>
      </Marquee>
    </div>
  );
}

export function FactoryMarqueeSection() {
  return (
    <section className="w-full bg-muted/40 py-10 overflow-hidden">
      <Row />
      <Row reverse />
      <Row />
    </section>
  );
}
