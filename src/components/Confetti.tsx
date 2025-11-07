"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const CONFETTI_COUNT = 50;
const COLORS = ["#127475", "#E54F6D"]; // Primary and Accent

interface ConfettiPiece {
  id: number;
  style: React.CSSProperties;
  className: string;
}

export function Confetti() {
  const [pieces, setPieces] = useState<ConfettiPiece[]>([]);

  useEffect(() => {
    const newPieces: ConfettiPiece[] = Array.from(
      { length: CONFETTI_COUNT },
      (_, i) => {
        const color = COLORS[Math.floor(Math.random() * COLORS.length)];
        const animationDelay = `${Math.random() * 5}s`;
        const duration = `${Math.random() * 3 + 4}s`;
        const left = `${Math.random() * 100}%`;
        const top = `${-20 + Math.random() * -80}px`;
        const opacity = Math.random() * 0.5 + 0.5;
        const transform = `rotate(${Math.random() * 360}deg)`;
        const isCircle = Math.random() > 0.5;

        return {
          id: i,
          style: {
            backgroundColor: color,
            left,
            top,
            opacity,
            transform,
            animationName: "fall",
            animationDuration: duration,
            animationDelay,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
          },
          className: isCircle
            ? "w-2 h-2 rounded-full"
            : "w-2 h-4",
        };
      }
    );
    setPieces(newPieces);
  }, []);

  return (
    <div className="absolute inset-0 pointer-events-none">
      {pieces.map((piece) => (
        <div
          key={piece.id}
          style={piece.style}
          className={cn("absolute", piece.className)}
        />
      ))}
      <style jsx global>{`
        @keyframes fall {
          to {
            transform: translateY(120vh) rotate(720deg);
          }
        }
      `}</style>
    </div>
  );
}
