"use client";

// Animated feature card, adapted from a pasted component: brand colours, no shadcn `cn`/theme tokens, and room for longer copy.
import Image from "next/image";
import { motion } from "framer-motion";

const colorVariants = {
  blue: { "--feature-color": "#052cc2" },
  lime: { "--feature-color": "#96d00a" },
  red: { "--feature-color": "#db162f" },
} as const;

type Props = {
  index: string;
  title: string;
  desc: string;
  imageSrc: string;
  imageWidth: number;
  imageHeight: number;
  color: keyof typeof colorVariants;
};

export function AnimatedFeatureCard({ index, title, desc, imageSrc, imageWidth, imageHeight, color }: Props) {
  return (
    <motion.div
      style={colorVariants[color] as React.CSSProperties}
      className="relative flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-brand-onyx/10 bg-brand-white p-6 pt-52 shadow-sm"
      whileHover="hover"
      initial="initial"
      variants={{ initial: { y: 0 }, hover: { y: -10, boxShadow: "0 20px 25px -5px rgb(15 15 15 / 0.15)" } }}
      transition={{ type: "spring", stiffness: 200, damping: 15 }}
    >
      {/* Background glow in the card's brand colour */}
      <div
        className="absolute inset-0 opacity-30"
        style={{ background: "radial-gradient(circle at 50% 20%, var(--feature-color) 0%, transparent 60%)" }}
      />

      <div className="absolute top-6 left-6 font-mono text-lg font-bold text-brand-onyx/50">{index}</div>

      {/* Icon, in the space above the text */}
      <motion.div
        className="absolute inset-x-0 top-0 flex h-56 items-center justify-center"
        variants={{ initial: { scale: 1, y: 0 }, hover: { scale: 1.15, y: -10 } }}
        transition={{ type: "spring", stiffness: 200, damping: 15 }}
      >
        <Image
          src={imageSrc}
          alt=""
          width={imageWidth}
          height={imageHeight}
          className="size-40 object-contain drop-shadow-[0_12px_20px_rgb(15_15_15/0.2)]"
        />
      </motion.div>

      {/* flex-1: the text box fills the card, so with equal-height cards every text box is as big as the tallest */}
      <div className="relative flex-1 rounded-lg border border-brand-onyx/10 bg-brand-white/80 p-4 backdrop-blur-sm">
        <h3 className="mb-2 text-lg font-extrabold text-brand-onyx">{title}</h3>
        <p className="text-sm text-justify leading-relaxed text-brand-onyx/80">{desc}</p>
      </div>
    </motion.div>
  );
}
