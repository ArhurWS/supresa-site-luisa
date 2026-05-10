import React, { useEffect, useState } from "react";

export default function SurpriseSite() {
  const targetDate = new Date('2026-05-10T00:01:00-03:00');

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  const [unlocked, setUnlocked] = useState(Date.now() >= targetDate.getTime());

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = getTimeLeft();
      setTimeLeft(remaining);

      if (Date.now() >= targetDate.getTime()) {
        setUnlocked(true);
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  function getTimeLeft() {
    const difference = targetDate.getTime() - Date.now();

    if (difference <= 0) {
      return {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
      };
    }

    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / (1000 * 60)) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  function openVideo() {
    window.location.href = "https://youtu.be/tMDgC3bvwxE";
  }

  return (
    <div className="min-h-screen bg-white flex items-center justify-center px-6">
      <div className="flex flex-col items-center gap-8 text-center">
        <div>
          <h1 className="text-6xl font-extralight tracking-[0.25em] text-black">
            10/05/2026
          </h1>
        </div>

        {!unlocked ? (
          <>
            <div className="text-2xl font-light text-black leading-relaxed">
              <p>
                {String(timeLeft.days).padStart(2, '0')}d :{' '}
                {String(timeLeft.hours).padStart(2, '0')}h :{' '}
                {String(timeLeft.minutes).padStart(2, '0')}m :{' '}
                {String(timeLeft.seconds).padStart(2, '0')}s
              </p>
            </div>

            <button
              disabled
              className="px-10 py-4 rounded-full border border-gray-300 text-gray-400 cursor-not-allowed text-lg"
            >
              Aguardando...
            </button>
          </>
        ) : (
          <button
            onClick={openVideo}
            className="px-12 py-5 rounded-full border border-black text-black text-2xl hover:bg-black hover:text-white transition-all duration-500 shadow-lg"
          >
            ❤ Abrir
          </button>
        )}
      </div>
    </div>
  );
}