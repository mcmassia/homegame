import { useState, useEffect } from 'react';
import { getTimeUntilSunday } from '../data/mockData';
import { Timer } from 'lucide-react';

export default function WeeklyCountdown() {
    const [timeLeft, setTimeLeft] = useState(getTimeUntilSunday());

    useEffect(() => {
        const interval = setInterval(() => {
            setTimeLeft(getTimeUntilSunday());
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const formatTime = (value: number) => value.toString().padStart(2, '0');

    return (
        <div className="flex items-center gap-2 bg-gradient-to-r from-orange-500 to-red-500 text-white px-3 py-2 rounded-xl">
            <Timer size={16} className="animate-pulse" />
            <div className="text-sm font-bold tabular-nums">
                {timeLeft.days > 0 && (
                    <span>{timeLeft.days}d </span>
                )}
                <span>{formatTime(timeLeft.hours)}:</span>
                <span>{formatTime(timeLeft.minutes)}:</span>
                <span>{formatTime(timeLeft.seconds)}</span>
            </div>
        </div>
    );
}
