"use client";

import { memo } from "react";
import { motion } from "framer-motion";
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import {
  Gauge,
  Target,
  Keyboard,
  Trophy,
  RotateCcw,
  Zap,
} from "lucide-react";
import type { WpmSnapshot } from "@/hooks/useTypingTest";

interface ResultSummaryProps {
  wpm: number;
  rawWpm: number;
  accuracy: number;
  errors: number;
  correct: number;
  totalKeystrokes: number;
  duration: number;
  wpmHistory: WpmSnapshot[];
  onRestart: () => void;
}

const ResultSummary = memo(function ResultSummary({
  wpm,
  rawWpm,
  accuracy,
  errors,
  correct,
  totalKeystrokes,
  duration,
  wpmHistory,
  onRestart,
}: ResultSummaryProps) {
  const consistency =
    wpmHistory.length > 1
      ? Math.round(
          100 -
            ((Math.max(...wpmHistory.map((h) => h.wpm)) -
              Math.min(...wpmHistory.map((h) => h.wpm))) /
              Math.max(1, Math.max(...wpmHistory.map((h) => h.wpm)))) *
              100
        )
      : 100;

  const stats = [
    {
      icon: Gauge,
      label: "WPM",
      value: wpm,
      color: "text-accent",
      size: "text-4xl",
    },
    {
      icon: Zap,
      label: "Raw WPM",
      value: rawWpm,
      color: "text-muted-foreground",
      size: "text-2xl",
    },
    {
      icon: Target,
      label: "Accuracy",
      value: `${accuracy}%`,
      color: accuracy >= 95 ? "text-success" : accuracy >= 85 ? "text-yellow-400" : "text-error",
      size: "text-2xl",
    },
    {
      icon: Trophy,
      label: "Consistency",
      value: `${consistency}%`,
      color: "text-muted-foreground",
      size: "text-2xl",
    },
    {
      icon: Keyboard,
      label: "Characters",
      value: `${correct}/${totalKeystrokes}`,
      color: "text-muted-foreground",
      size: "text-lg",
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="mx-auto w-full max-w-3xl space-y-8"
    >
      {/* Stats grid */}
      <div className="grid grid-cols-5 gap-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
            className="flex flex-col items-center gap-1 rounded-xl bg-surface p-4"
          >
            <stat.icon className="mb-1 h-4 w-4 text-muted" />
            <span className={`font-bold tabular-nums ${stat.color} ${stat.size}`}>
              {stat.value}
            </span>
            <span className="text-[10px] uppercase tracking-wider text-muted">
              {stat.label}
            </span>
          </motion.div>
        ))}
      </div>

      {/* WPM Chart */}
      {wpmHistory.length > 1 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="rounded-xl border border-border bg-surface p-6"
        >
          <h3 className="mb-4 text-xs uppercase tracking-wider text-muted">
            Speed Over Time
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={wpmHistory}>
              <defs>
                <linearGradient id="wpmGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#a78bfa" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#a78bfa" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="rawGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#71717a" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#71717a" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#27272a"
                vertical={false}
              />
              <XAxis
                dataKey="time"
                tick={{ fontSize: 11, fill: "#71717a" }}
                axisLine={{ stroke: "#27272a" }}
                tickLine={false}
                tickFormatter={(v) => `${v}s`}
              />
              <YAxis
                tick={{ fontSize: 11, fill: "#71717a" }}
                axisLine={false}
                tickLine={false}
                width={35}
              />
              <Tooltip
                contentStyle={{
                  background: "#18181b",
                  border: "1px solid #27272a",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
                labelFormatter={(v) => `${v}s`}
              />
              <Area
                type="monotone"
                dataKey="raw"
                stroke="#71717a"
                strokeWidth={1.5}
                fill="url(#rawGradient)"
                dot={false}
                name="Raw"
              />
              <Area
                type="monotone"
                dataKey="wpm"
                stroke="#a78bfa"
                strokeWidth={2}
                fill="url(#wpmGradient)"
                dot={false}
                name="WPM"
                activeDot={{
                  r: 4,
                  fill: "#a78bfa",
                  stroke: "#18181b",
                  strokeWidth: 2,
                }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </motion.div>
      )}

      {/* Restart */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="flex justify-center"
      >
        <button
          onClick={onRestart}
          className="group flex cursor-pointer items-center gap-2 rounded-xl bg-surface px-6 py-3 text-sm text-muted transition-all hover:bg-surface-hover hover:text-foreground"
        >
          <RotateCcw className="h-4 w-4 transition-transform group-hover:-rotate-180" />
          Try Again
        </button>
      </motion.div>
    </motion.div>
  );
});

export default ResultSummary;
