"use client";

import { manrope } from "@/utils/fonts";
import React, { useState } from "react";
import { experiences } from "@/data/experience";
import { motion } from "framer-motion";
import { SectionHeader } from "./ui/SectionHeader";

const LINE_DURATION = 2.5;
const DOT_RADIUS = 3.5;

const growthPath =
  "M 45 155 L 80 148 L 115 152 L 150 135 L 185 140 L 215 118 L 218 108 L 280 100 L 310 108 L 345 88 L 375 95 L 378 68 L 388 45";

const learningFrom = { x: 388, y: 45 };
const learningTo = { x: 508, y: 45 };
const learningPath = `M ${learningFrom.x} ${learningFrom.y} L ${learningTo.x} ${learningTo.y}`;

const milestones = [
  {
    exp: experiences[0],
    cx: 45,
    cy: 155,
    textY: 173,
    align: "middle" as const,
  },
  {
    exp: experiences[1],
    cx: 218,
    cy: 108,
    textY: 126,
    align: "middle" as const,
  },
  {
    exp: experiences[2],
    cx: 388,
    cy: 45,
    textY: 63,
    align: "middle" as const,
  },
  {
    exp: experiences[3],
    cx: learningTo.x,
    cy: learningTo.y,
    textY: 63,
    align: "middle" as const,
  },
];

const Experience = () => {
  const [pulseActive, setPulseActive] = useState(false);
  const lastIndex = milestones.length - 1;

  return (
    <div className="relative mt-8 max-w-3xl">
      <SectionHeader title="Build Log" />

      <div className="relative w-full aspect-[3/1] sm:aspect-[3.5/1] overflow-hidden">
        <svg
          viewBox="0 0 570 200"
          className="w-full h-full overflow-visible"
          preserveAspectRatio="xMinYMid meet"
        >
          <motion.path
            d={growthPath}
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="stroke-zinc-600"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: LINE_DURATION, ease: "easeInOut" }}
          />

          <motion.path
            d={learningPath}
            fill="none"
            strokeWidth="1.5"
            strokeLinecap="round"
            className="stroke-zinc-600"
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              duration: 0.45,
              ease: "easeInOut",
              delay: LINE_DURATION * 0.92,
            }}
            onAnimationComplete={() => setPulseActive(true)}
          />

          {milestones.map((m, i) => {
            const isCurrent = i === lastIndex;
            const nodeDelay =
              i === lastIndex
                ? LINE_DURATION * 0.92 + 0.2
                : 0.15 + (i / (lastIndex - 1)) * LINE_DURATION * 0.85;

            const duration = m.exp.duration;
            const padX = 8;
            const tipW = duration.length * 5.8 + padX * 2;
            const tipH = 16;
            const isFirst = i === 0;
            const tipX = isFirst ? m.cx - 40 : m.cx - tipW / 2;
            const tipY = m.cy - tipH - 16;
            const tipTextX = isFirst ? tipX + tipW / 2 : m.cx;

            return (
              <g key={i}>
                {isCurrent && pulseActive && (
                  <motion.circle
                    cx={m.cx}
                    cy={m.cy}
                    r={DOT_RADIUS}
                    fill="none"
                    strokeWidth="1.5"
                    className="stroke-zinc-400"
                    initial={{ scale: 1, opacity: 1 }}
                    animate={{ scale: [1, 3.2], opacity: [1, 0] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                )}

                <motion.circle
                  cx={m.cx}
                  cy={m.cy}
                  r={DOT_RADIUS}
                  className={
                    isCurrent && pulseActive ? "fill-zinc-200" : "fill-zinc-500"
                  }
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: nodeDelay,
                    type: "spring",
                  }}
                />

                <motion.g
                  initial={{ opacity: 0, y: 5 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: nodeDelay + 0.15 }}
                >
                  {!isCurrent && (
                    <>
                      <rect
                        x={tipX}
                        y={tipY}
                        width={tipW}
                        height={tipH}
                        rx={3}
                        className="fill-zinc-800 stroke-zinc-700"
                        strokeWidth="0.75"
                      />
                      <text
                        x={tipTextX}
                        y={tipY + tipH / 2}
                        fontSize="11"
                        textAnchor="middle"
                        dominantBaseline="central"
                        className="font-mono fill-zinc-200"
                      >
                        {duration}
                      </text>
                    </>
                  )}

                  <text
                    x={m.cx}
                    y={m.textY}
                    fontSize="11"
                    fontWeight="600"
                    textAnchor={m.align}
                    className={`${manrope} fill-zinc-50`}
                  >
                    {m.exp.role || m.exp.company}
                  </text>
                </motion.g>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
};

export default Experience;