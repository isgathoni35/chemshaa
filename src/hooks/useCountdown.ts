"use client";

import { useState, useEffect, useMemo } from "react";

export interface CountdownResult {
  formattedTime: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalSecondsRemaining: number;
  isMounted: boolean;
}

/**
 * Calculates target time for tomorrow at 2:00 PM (14:00:00)
 */
function getTomorrow2PM(): Date {
  const now = new Date();
  const target = new Date(now);
  target.setDate(target.getDate() + 1);
  target.setHours(14, 0, 0, 0);
  return target;
}

const DEFAULT_INITIAL_TIME = "14:49:40";

export function useCountdown(customTargetDate?: Date): CountdownResult {
  const [isMounted, setIsMounted] = useState(false);
  const [formattedTime, setFormattedTime] = useState<string>(DEFAULT_INITIAL_TIME);
  const [timeLeft, setTimeLeft] = useState<number>(14 * 3600 + 49 * 60 + 40);

  const targetTime = useMemo(() => {
    return customTargetDate ? customTargetDate.getTime() : getTomorrow2PM().getTime();
  }, [customTargetDate]);

  useEffect(() => {
    setIsMounted(true);

    const calculateRemaining = () => {
      const now = Date.now();
      const diffInSeconds = Math.max(0, Math.floor((targetTime - now) / 1000));
      setTimeLeft(diffInSeconds);

      const hours = Math.floor(diffInSeconds / 3600);
      const minutes = Math.floor((diffInSeconds % 3600) / 60);
      const seconds = diffInSeconds % 60;
      const pad = (n: number) => String(n).padStart(2, "0");

      setFormattedTime(`${pad(hours)}:${pad(minutes)}:${pad(seconds)}`);
    };

    calculateRemaining();
    const interval = setInterval(calculateRemaining, 1000);

    return () => clearInterval(interval);
  }, [targetTime]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;
  const pad = (n: number) => String(n).padStart(2, "0");

  return {
    formattedTime,
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
    totalSecondsRemaining: timeLeft,
    isMounted,
  };
}
