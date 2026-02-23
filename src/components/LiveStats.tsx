"use client";

import { memo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gauge, Target, Clock } from "lucide-react";

interface LiveStatsProps {
  wpm: number;
  accuracy: number;
  timeLeft: number;
  status: "idle" | "running" | "finished";
}

const LiveStats = memo(function LiveStats({
  wpm,
  accuracy,
  timeLeft,
  status,
}: LiveStatsProps) {
  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <AnimatePresence>
      {status !== "finished" && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3 }}
          className="flex items-center justify-center gap-8 py-4"
        >
          {/* Timer */}
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-muted" />
            <span
              className={`text-2xl font-semibold tabular-nums ${
                timeLeft <= 10 && status === "running"
                  ? "text-error"
                  : "text-accent"
              }`}
            >
              {formatTime(timeLeft)}
            </span>
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-border" />

          {/* WPM */}
          <div className="flex items-center gap-2">
            <Gauge className="h-4 w-4 text-muted" />
            <div className="flex flex-col">
              <span className="text-2xl font-semibold tabular-nums text-foreground">
                {status === "idle" ? "—" : wpm}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted">
                WPM
              </span>
            </div>
          </div>

          {/* Divider */}
          <div className="h-6 w-px bg-border" />

          {/* Accuracy */}
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-muted" />
            <div className="flex flex-col">
              <span className="text-2xl font-semibold tabular-nums text-foreground">
                {status === "idle" ? "—" : `${accuracy}%`}
              </span>
              <span className="text-[10px] uppercase tracking-wider text-muted">
                ACC
              </span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
});

export default LiveStats;
