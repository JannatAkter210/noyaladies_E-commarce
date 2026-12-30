import { useEffect, useState } from "react";
import api from "../api/axios";

const OfferBar = () => {
  const [offer, setOffer] = useState(null);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    api.get("/settings").then((res) => {
      if (res.data?.data) setOffer(res.data.data);
    });
  }, []);

  useEffect(() => {
    if (!offer?.offerActive || !offer?.offerEndDate) return;

    const updateTimer = () => {
      const end = new Date(offer.offerEndDate).getTime();
      const now = Date.now();
      const diff = end - now;

      if (diff <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      setTimeLeft({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((diff / 1000 / 60) % 60),
        seconds: Math.floor((diff / 1000) % 60),
      });
    };

    updateTimer();
    const interval = setInterval(updateTimer, 1000);
    return () => clearInterval(interval);
  }, [offer]);

  if (!offer || !offer.offerActive) return null;

  const pad = (n) => String(n).padStart(2, "0");

  return (
    <div className="bg-[#0b0d12] text-white py-2.5 px-4 border-b border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-6 text-center">
        {/* Offer Text */}
        <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.18em] uppercase text-pink-100">
          {offer.offerText || "CLOCK'S TICKING... THE OFFER ENDS IN !"}
        </p>

        {/* Live Countdown Digits */}
        <div className="flex items-center gap-2 sm:gap-3 font-sans">
          <div className="flex flex-col items-center">
            <span className="text-lg sm:text-2xl font-black leading-none">{pad(timeLeft.days)}</span>
            <span className="text-[8px] sm:text-[9px] tracking-widest text-gray-400 mt-1">DAYS</span>
          </div>
          <span className="text-lg sm:text-xl font-bold pb-3">:</span>
          <div className="flex flex-col items-center">
            <span className="text-lg sm:text-2xl font-black leading-none">{pad(timeLeft.hours)}</span>
            <span className="text-[8px] sm:text-[9px] tracking-widest text-gray-400 mt-1">HOURS</span>
          </div>
          <span className="text-lg sm:text-xl font-bold pb-3">:</span>
          <div className="flex flex-col items-center">
            <span className="text-lg sm:text-2xl font-black leading-none">{pad(timeLeft.minutes)}</span>
            <span className="text-[8px] sm:text-[9px] tracking-widest text-gray-400 mt-1">MINUTES</span>
          </div>
          <span className="text-lg sm:text-xl font-bold pb-3">:</span>
          <div className="flex flex-col items-center">
            <span className="text-lg sm:text-2xl font-black leading-none text-amber-400">
              {pad(timeLeft.seconds)}
            </span>
            <span className="text-[8px] sm:text-[9px] tracking-widest text-gray-400 mt-1">SECONDS</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfferBar;
