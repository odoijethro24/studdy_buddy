
import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { SPRING } from '../motion/presets';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * UI PERFECTION PASS
 * Ensures all components respect the strictly local, human-centric design.
 */

export const Card = ({ children, className, onClick, layoutId }: { children?: React.ReactNode, className?: string, onClick?: () => void, layoutId?: string }) => (
  <motion.div
    layoutId={layoutId}
    whileTap={onClick ? { scale: 0.98 } : undefined}
    onClick={onClick}
    className={cn(
      "bg-white dark:bg-[#0B1020] rounded-[2.5rem] border border-gray-100 dark:border-white/5 transition-all duration-300",
      onClick && "cursor-pointer active:bg-gray-50 dark:active:bg-white/10",
      className
    )}
  >
    {children}
  </motion.div>
);

export const IconButton = ({ icon: Icon, onClick, className, size = 20 }: { icon: any, onClick?: () => void, className?: string, size?: number }) => (
  <motion.button
    whileTap={{ scale: 0.9, rotate: -5 }}
    onClick={onClick}
    className={cn(
      "p-4 rounded-[1.5rem] flex items-center justify-center transition-all bg-white dark:bg-white/5 shadow-sm border border-gray-100 dark:border-white/10 text-gray-900 dark:text-white active:bg-gray-50 dark:active:bg-white/10 min-w-[48px] min-h-[48px]",
      className
    )}
  >
    <Icon size={size} strokeWidth={2.5} />
  </motion.button>
);

export const AnimatedCheckbox = ({ checked, onChange }: { checked: boolean, onChange: () => void }) => (
  <motion.button
    onClick={(e) => {
      e.stopPropagation();
      onChange();
    }}
    className={cn(
      "w-9 h-9 rounded-xl border-2 flex items-center justify-center transition-all min-w-[36px]",
      checked ? "bg-gray-900 dark:bg-white border-gray-900 dark:border-white" : "bg-white dark:bg-transparent border-gray-200 dark:border-white/20"
    )}
    whileTap={{ scale: 0.8 }}
    aria-label={checked ? "Mark as incomplete" : "Mark as complete"}
  >
    <AnimatePresence mode="wait">
      {checked && (
        <motion.svg
          key="check"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          exit={{ pathLength: 0, opacity: 0 }}
          transition={{ duration: 0.2 }}
          className={cn("w-5 h-5", checked && "text-white dark:text-[#0B1020]")}
        >
          <polyline points="20 6 9 17 4 12" />
        </motion.svg>
      )}
    </AnimatePresence>
  </motion.button>
);

export const ProgressRing = ({ progress, color = '#0B1020', size = 48, strokeWidth = 4 }: { progress: number, color?: string, size?: number, strokeWidth?: number }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (progress / 100) * circumference;

  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke="currentColor"
        strokeWidth={strokeWidth}
        fill="transparent"
        className="text-gray-100 dark:text-white/5"
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        stroke={color === '#0B1020' && window.matchMedia('(prefers-color-scheme: dark)').matches ? '#FFFFFF' : color}
        strokeWidth={strokeWidth}
        fill="transparent"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ ...SPRING.soft, delay: 0.2 }}
        strokeLinecap="round"
      />
    </svg>
  );
};
