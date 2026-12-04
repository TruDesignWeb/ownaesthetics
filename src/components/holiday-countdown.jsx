"use client";

import { useEffect, useState } from "react";
import styles from "../views/holiday-shop.module.css";

const units = [
  ["days", 86_400_000],
  ["hours", 3_600_000],
  ["mins", 60_000],
  ["secs", 1_000],
];

function getTimeLeft() {
  let remaining = Math.max(0, new Date("2026-12-17T00:00:00-06:00").getTime() - Date.now());

  return units.map(([label, duration]) => {
    const value = Math.floor(remaining / duration);
    remaining %= duration;
    return { label, value: String(value).padStart(2, "0") };
  });
}

export default function HolidayCountdown() {
  const [timeLeft, setTimeLeft] = useState(null);

  useEffect(() => {
    const update = () => setTimeLeft(getTimeLeft());
    update();
    const intervalId = window.setInterval(update, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div className={styles.countdown} aria-label="Countdown to the end of the holiday event">
      <span className={styles.countdownLabel}>Event ends Dec 16:</span>
      <div className={styles.countdownUnits}>
        {units.map(([label], index) => (
          <div className={styles.countdownUnit} key={label}>
            <span className={styles.countdownValue}>{timeLeft?.[index].value ?? "--"}</span>
            <span className={styles.countdownUnitLabel}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
