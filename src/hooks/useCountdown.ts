"use client";

import { useState, useEffect, useMemo } from "react";

export interface CountdownResult {
  formattedTime: string;
  hours: string;
  minutes: string;
  seconds: string;
  totalSecondsRemaining: number;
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

export function useCountdown(customTargetDate?: Date): CountdownResult {
  // Default to tomorrow at 2:00 PM if no custom date is provided
  const targetTime = useMemo(() => {
    return customTargetDate ? customTargetDate.getTime() : getTomorrow2PM().getTime();
  }, [customTargetDate]);

  const [timeLeft, setTimeLeft] = useState<number>(() => {
    const diff = Math.max(0, Math.floor((targetTime - Date.now()) / 1000));
    return diff > 0 ? diff : 14 * 3600 + 49 * 60 + 40; // Default preview fallback: 14:49:40
  });

  useEffect(() => {
    const calculateRemaining = () => {
      const now = Date.now();
      const diffInSeconds = Math.max(0, Math.floor((targetTime - now) / 1000));
      setTimeLeft(diffInSeconds);
    };

    calculateRemaining();
    const interval = setInterval(calculateRemaining, 1000);

    return () => clearInterval(interval);
  }, [targetTime]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const pad = (n: number) => String(n).padStart(2, "0");

  const formattedHours = pad(hours);
  const formattedMinutes = pad(minutes);
  const formattedSeconds = pad(seconds);
  const formattedTime = `${formattedHours}:${formattedMinutes}:${formattedSeconds}`;

  return {
    formattedTime,
    hours: formattedHours,
    minutes: formattedMinutes,
    seconds: formattedSeconds,
    totalSecondsRemaining: timeLeft,
  };
}
