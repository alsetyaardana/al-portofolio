"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { BookOpen, Compass, FileText, FolderKanban } from "lucide-react";
import { externalLinks } from "@/content/data";
import { useLanguage } from "./LanguageProvider";

const CYCLE = 7.5;
const TIMES = [0, 0.14, 0.25, 0.36, 0.78, 1];

export function IdeaSparkIllustration() {
  const { lang } = useLanguage();
  const [activeNode, setActiveNode] = useState(0);
  const [hoveredNode, setHoveredNode] = useState<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActiveNode((prev) => (prev + 1) % 4);
    }, 1875);
    return () => window.clearInterval(id);
  }, []);

  const highlighted = hoveredNode ?? activeNode;

  const nodes = [
    {
      id: "karya",
      label: lang === "id" ? "Karya" : "Work",
      href: externalLinks.proyek,
      Icon: FolderKanban,
      posClass: "left-0 top-5 sm:left-1",
      path: "M 164 136 Q 112 104 72 82",
    },
    {
      id: "catatan",
      label: lang === "id" ? "Catatan" : "Notes",
      href: externalLinks.blog,
      Icon: FileText,
      posClass: "right-0 top-5 sm:right-1",
      path: "M 236 136 Q 288 104 328 82",
    },
    {
      id: "buku",
      label: lang === "id" ? "Buku" : "Book",
      href: externalLinks.buku,
      Icon: BookOpen,
      posClass: "bottom-14 left-0 sm:left-1",
      path: "M 150 218 Q 108 220 72 224",
    },
    {
      id: "perjalanan",
      label: lang === "id" ? "Perjalanan" : "Journey",
      href: externalLinks.about,
      Icon: Compass,
      posClass: "bottom-14 right-0 sm:right-1",
      path: "M 250 218 Q 292 220 328 224",
    },
  ];

  return (
    <div className="relative mx-auto h-[320px] w-full max-w-[400px] select-none sm:h-[340px]">
      {/* Ambient radial light cast by the bulb onto the surrounding canvas */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[16%] h-64 w-64 -translate-x-1/2 -translate-y-1/4 rounded-full blur-[70px]"
        style={{ backgroundColor: "var(--accent)" }}
        animate={{
          opacity: [0.06, 0.08, 0.12, 0.36, 0.26, 0.06],
          scale: [0.85, 0.9, 0.94, 1.2, 1.08, 0.85],
        }}
        transition={{
          duration: CYCLE,
          repeat: Infinity,
          times: TIMES,
          ease: "easeInOut",
        }}
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 400 340"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="pointer-events-none relative z-10 h-full w-full overflow-visible"
      >
        <defs>
          <radialGradient id="bulbAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F5F7FA" stopOpacity="0.9" />
            <stop offset="35%" stopColor="#5B9DFF" stopOpacity="0.48" />
            <stop offset="70%" stopColor="#2E6BFF" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#2E6BFF" stopOpacity="0" />
          </radialGradient>

          <linearGradient id="rimLight" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#F5F7FA" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#5B9DFF" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#2E6BFF" stopOpacity="0.2" />
          </linearGradient>

          <linearGradient id="bustFill" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#162030" />
            <stop offset="100%" stopColor="#0A0E14" />
          </linearGradient>

          <radialGradient id="faceGlow" cx="50%" cy="20%" r="75%">
            <stop offset="0%" stopColor="#5B9DFF" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#5B9DFF" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Outer orbital ring illuminating around the character */}
        <motion.circle
          cx="200"
          cy="182"
          r="116"
          stroke="var(--border-strong)"
          strokeWidth="1"
          strokeDasharray="4 6"
          animate={{ opacity: [0.3, 0.4, 0.45, 0.85, 0.68, 0.3] }}
          transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
        />

        {/* 4 Signal Paths connecting center idea to Karya, Catatan, Buku, Perjalanan */}
        {nodes.map((node, idx) => {
          const isLit = highlighted === idx;
          return (
            <g key={node.id}>
              <path
                d={node.path}
                stroke={isLit ? "var(--signal)" : "var(--border-strong)"}
                strokeWidth={isLit ? "1.6" : "1.1"}
                strokeDasharray="3 4"
                strokeLinecap="round"
                opacity={isLit ? 0.95 : 0.45}
              />
              {isLit ? (
                <motion.path
                  d={node.path}
                  stroke="var(--accent)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0, opacity: 0.9 }}
                  animate={{ pathLength: 1, opacity: [0.2, 1, 0.4] }}
                  transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
                />
              ) : null}
            </g>
          );
        })}

        {/* Shoulders & Neck (centered at x=200) */}
        <motion.g
          animate={{ y: [0, 1, 1, -2, -1, 0] }}
          transition={{ duration: CYCLE, repeat: Infinity, times: TIMES, ease: "easeInOut" }}
        >
          <path
            d="M 118 318 C 120 278 144 256 178 248 L 186 234 L 214 234 L 222 248 C 256 256 280 278 282 318 Z"
            fill="url(#bustFill)"
            stroke="var(--border-strong)"
            strokeWidth="1.6"
          />
          <path
            d="M 179 248 L 200 280 L 221 248"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M 186 238 C 194 246 206 246 214 238"
            stroke="var(--text-faint)"
            strokeWidth="1.2"
          />
          <path
            d="M 186 218 L 186 239 C 194 246 206 246 214 239 L 214 218 Z"
            fill="#111824"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
          />

          {/* Shoulder rim lights when bulb shines */}
          <motion.g
            animate={{ opacity: [0, 0, 0, 1, 0.85, 0] }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES, ease: "easeInOut" }}
          >
            <path
              d="M 122 302 C 128 272 148 256 178 248"
              stroke="url(#rimLight)"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M 222 248 C 252 256 272 272 278 302"
              stroke="url(#rimLight)"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </motion.g>
        </motion.g>

        {/* Expressive Head + Face Group (centered at x=200) */}
        <motion.g
          animate={{
            rotate: [0, -2.5, 2.5, 0, 0, 0],
            y: [0, 1.5, 1.5, -3.5, -1.5, 0],
          }}
          transition={{ duration: CYCLE, repeat: Infinity, times: TIMES, ease: "easeInOut" }}
          style={{ transformOrigin: "200px 226px" }}
        >
          {/* Ears */}
          <path
            d="M 164 176 C 157 176 157 193 165 194"
            fill="#111824"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M 236 176 C 243 176 243 193 235 194"
            fill="#111824"
            stroke="var(--border-strong)"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Face Shape */}
          <path
            d="M 165 168 C 165 140 180 128 200 128 C 220 128 235 140 235 168 L 235 188 C 235 208 220 224 200 224 C 180 224 165 208 165 188 Z"
            fill="#131B29"
            stroke="var(--border-strong)"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />

          {/* Overhead light cast onto forehead & face */}
          <motion.path
            d="M 166 168 C 166 141 181 129 200 129 C 219 129 234 141 234 168 L 234 188 C 234 207 219 222 200 222 C 181 222 166 207 166 188 Z"
            fill="url(#faceGlow)"
            animate={{ opacity: [0, 0, 0, 1, 0.8, 0] }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
          />

          {/* Hair */}
          <path
            d="M 163 174 C 160 150 169 124 200 122 C 229 121 240 144 237 174 C 235 162 230 152 221 147 C 212 143 202 148 191 149 C 180 150 172 147 168 154 C 165 159 164 166 163 174 Z"
            fill="#0D121B"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Expressive Morphing Eyebrows */}
          <motion.path
            stroke="var(--text-dim)"
            strokeWidth="1.9"
            strokeLinecap="round"
            animate={{
              d: [
                "M 176 166 Q 184 163 192 166",
                "M 176 167 Q 184 165 192 168",
                "M 176 164 Q 184 160 192 163",
                "M 175 160 Q 184 155 193 160",
                "M 176 163 Q 184 159 192 163",
                "M 176 166 Q 184 163 192 166",
              ],
            }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES, ease: "easeInOut" }}
          />
          <motion.path
            stroke="var(--text-dim)"
            strokeWidth="1.9"
            strokeLinecap="round"
            animate={{
              d: [
                "M 208 166 Q 216 163 224 166",
                "M 208 164 Q 216 160 224 163",
                "M 208 167 Q 216 165 224 168",
                "M 207 160 Q 216 155 225 160",
                "M 208 163 Q 216 159 224 163",
                "M 208 166 Q 216 163 224 166",
              ],
            }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES, ease: "easeInOut" }}
          />

          {/* Animated Eyes */}
          <motion.g
            animate={{
              x: [0, -2.5, 2.5, 0, 0, 0],
              y: [0, -0.5, -0.5, -1, 0, 0],
            }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES, ease: "easeInOut" }}
          >
            <motion.ellipse
              cx="184"
              cy="175"
              rx="3"
              ry="3.2"
              fill="var(--signal)"
              animate={{
                scaleY: [1, 1, 0.12, 1.15, 0.9, 1],
                scaleX: [1, 1, 1.1, 1.1, 1.05, 1],
              }}
              transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
              style={{ transformOrigin: "184px 175px" }}
            />
            <motion.ellipse
              cx="216"
              cy="175"
              rx="3"
              ry="3.2"
              fill="var(--signal)"
              animate={{
                scaleY: [1, 1, 0.12, 1.15, 0.9, 1],
                scaleX: [1, 1, 1.1, 1.1, 1.05, 1],
              }}
              transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
              style={{ transformOrigin: "216px 175px" }}
            />
            <motion.circle
              cx="185.2"
              cy="173.6"
              r="1.1"
              fill="#F5F7FA"
              animate={{ opacity: [0.3, 0.3, 0, 1, 0.9, 0.3] }}
              transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
            />
            <motion.circle
              cx="217.2"
              cy="173.6"
              r="1.1"
              fill="#F5F7FA"
              animate={{ opacity: [0.3, 0.3, 0, 1, 0.9, 0.3] }}
              transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
            />
          </motion.g>

          {/* Subtle nose */}
          <path
            d="M 200 178 L 200 188 Q 200 190 202 190"
            stroke="var(--border-strong)"
            strokeWidth="1.3"
            strokeLinecap="round"
          />

          {/* Cheek highlights during genuine smile */}
          <motion.ellipse
            cx="177"
            cy="194"
            rx="5.5"
            ry="2.8"
            fill="var(--signal)"
            animate={{ opacity: [0, 0, 0, 0.22, 0.26, 0] }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
          />
          <motion.ellipse
            cx="223"
            cy="194"
            rx="5.5"
            ry="2.8"
            fill="var(--signal)"
            animate={{ opacity: [0, 0, 0, 0.22, 0.26, 0] }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
          />

          {/* Morphing Mouth */}
          <motion.path
            stroke="var(--text)"
            strokeWidth="1.8"
            strokeLinecap="round"
            animate={{
              d: [
                "M 191 202 Q 200 203 209 202",
                "M 194 203 Q 200 201 206 202",
                "M 193 202 Q 200 202 207 201",
                "M 188 200 Q 200 210 212 200",
                "M 185 198 Q 200 214 215 198",
                "M 191 202 Q 200 203 209 202",
              ],
              stroke: ["#9AA5B1", "#9AA5B1", "#9AA5B1", "#F5F7FA", "#F5F7FA", "#9AA5B1"],
            }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES, ease: "easeInOut" }}
          />

          <motion.path
            d="M 190 201 Q 200 208 210 201"
            stroke="#5B9DFF"
            strokeWidth="1.2"
            strokeLinecap="round"
            animate={{ opacity: [0, 0, 0, 0.5, 0.85, 0] }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
          />

          {/* Rim Light on Hair & Face Edges */}
          <motion.g
            animate={{ opacity: [0, 0, 0, 1, 0.85, 0] }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES, ease: "easeInOut" }}
          >
            <path
              d="M 167 146 C 175 128 188 122 200 122 C 214 122 227 129 234 146"
              stroke="url(#rimLight)"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <path
              d="M 165 178 L 165 188 C 165 196 168 204 174 210"
              stroke="var(--signal)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M 235 178 L 235 188 C 235 196 232 204 226 210"
              stroke="var(--signal)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </motion.g>
        </motion.g>

        {/* Overhead Lightbulb centered above head */}
        <motion.g
          animate={{
            y: [10, 9, 8, -4, -2, 10],
            scale: [0.85, 0.86, 0.88, 1.07, 1, 0.85],
            opacity: [0.22, 0.24, 0.3, 1, 0.98, 0.22],
          }}
          transition={{ duration: CYCLE, repeat: Infinity, times: TIMES, ease: "easeOut" }}
          style={{ transformOrigin: "200px 72px" }}
        >
          <motion.circle
            cx="200"
            cy="66"
            r="60"
            fill="url(#bulbAura)"
            animate={{
              opacity: [0, 0, 0, 1, 0.85, 0],
              scale: [0.6, 0.6, 0.6, 1.18, 1.04, 0.6],
            }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
            style={{ transformOrigin: "200px 66px" }}
          />

          <motion.g
            animate={{
              opacity: [0, 0, 0, 1, 0.85, 0],
              scale: [0.7, 0.7, 0.7, 1.1, 1, 0.7],
            }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
            style={{ transformOrigin: "200px 66px" }}
          >
            {[
              [200, 30, 200, 18],
              [172, 40, 162, 30],
              [228, 40, 238, 30],
              [158, 64, 144, 64],
              [242, 64, 256, 64],
              [169, 88, 158, 96],
              [231, 88, 242, 96],
            ].map(([x1, y1, x2, y2]) => (
              <line
                key={`${x1}-${y1}`}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#5B9DFF"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ))}
          </motion.g>

          <motion.path
            d="M 200 40 C 184 40 174 51 174 65 C 174 74 179 81 185 86 C 188 89 189 92 190 96 L 210 96 C 211 92 212 89 215 86 C 221 81 226 74 226 65 C 226 51 216 40 200 40 Z"
            animate={{
              fill: ["#0D1117", "#0D1117", "#0D1117", "#2E6BFF", "#2557D6", "#0D1117"],
              stroke: ["#2B3644", "#2B3644", "#2B3644", "#F5F7FA", "#5B9DFF", "#2B3644"],
            }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          <motion.path
            d="M 194 86 L 194 71 L 197 66 L 200 71 L 203 66 L 206 71 L 206 86"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.6"
            animate={{
              stroke: ["#4B5563", "#4B5563", "#4B5563", "#FFFFFF", "#F5F7FA", "#4B5563"],
            }}
            transition={{ duration: CYCLE, repeat: Infinity, times: TIMES }}
          />

          <rect x="191" y="97" width="18" height="4" rx="1.5" fill="#2B3644" />
          <rect x="193" y="102" width="14" height="3.5" rx="1.5" fill="#1F2733" />
        </motion.g>
      </svg>

      {/* 4 Interactive Hub Ecosystem Nodes: Karya, Catatan, Buku, Perjalanan */}
      {nodes.map((node, idx) => {
        const Icon = node.Icon;
        const isLit = highlighted === idx;
        return (
          <Link
            key={node.id}
            href={node.href}
            onMouseEnter={() => setHoveredNode(idx)}
            onMouseLeave={() => setHoveredNode(null)}
            className={`absolute z-20 inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 font-mono text-xs backdrop-blur-sm transition-all duration-300 ${
              node.posClass
            } ${
              isLit
                ? "border-accent/70 bg-surface-2 text-text shadow-lg shadow-accent/15 -translate-y-0.5"
                : "border-border-strong bg-surface/90 text-text-dim hover:border-accent/60 hover:text-text"
            }`}
          >
            <Icon className={`h-3.5 w-3.5 transition-colors ${isLit ? "text-signal" : "text-text-faint"}`} />
            <span>{node.label}</span>
          </Link>
        );
      })}
    </div>
  );
}
