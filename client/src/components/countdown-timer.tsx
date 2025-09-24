import { useState, useEffect } from "react";

interface CountdownTimerProps {
  onComplete: () => void;
}

export function CountdownTimer({ onComplete }: CountdownTimerProps) {
  const [countdown, setCountdown] = useState(10);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => {
        setCountdown(countdown - 1);
      }, 1000);
      return () => clearTimeout(timer);
    } else {
      onComplete();
    }
  }, [countdown, onComplete]);

  if (countdown <= 0) {
    return (
      <div className="text-lg text-accent font-semibold fade-in" data-testid="scroll-message">
        ↓ Scroll Down ↓
      </div>
    );
  }

  return (
    <div className="text-2xl font-bold text-primary countdown-animation" data-testid="countdown-timer">
      Please wait {countdown} seconds...
    </div>
  );
}
