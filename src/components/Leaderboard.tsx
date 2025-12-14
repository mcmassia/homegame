import { useState, useMemo, useEffect } from 'react';
import { Crown, TrendingUp } from 'lucide-react';
import { useTaskStore } from '../stores/taskStore';
import { useHomeStore } from '../stores/homeStore';
import type { LeaderboardEntry } from '../types';

type Period = 'day' | 'week' | 'month' | 'year';

interface LeaderboardProps {
    defaultPeriod?: Period;
    period?: Period; // For external control
    compact?: boolean;
}

export default function Leaderboard({ defaultPeriod = 'day', period: externalPeriod, compact = false }: LeaderboardProps) {
    const [internalPeriod, setInternalPeriod] = useState<Period>(externalPeriod || defaultPeriod);
    const period = externalPeriod || internalPeriod;
    const logs = useTaskStore((state) => state.logs);
    const members = useHomeStore((state) => state.members);

    // Memoize leaderboard calculation to prevent infinite loops
    const leaderboard = useMemo(() => {
        const now = new Date();

        // Filter logs by period
        const filteredLogs = logs.filter((log) => {
            const logDate = new Date(log.completedAt);
            switch (period) {
                case 'day':
                    return logDate.toDateString() === now.toDateString();
                case 'week': {
                    const weekAgo = new Date(now);
                    weekAgo.setDate(weekAgo.getDate() - 7);
                    return logDate >= weekAgo;
                }
                case 'month': {
                    return logDate.getMonth() === now.getMonth() &&
                        logDate.getFullYear() === now.getFullYear();
                }
                case 'year':
                    return logDate.getFullYear() === now.getFullYear();
                default:
                    return true;
            }
        });

        // Aggregate by user
        const userStats: Record<string, LeaderboardEntry> = {};
        filteredLogs.forEach((log) => {
            const member = members.find((m) => m.odId === log.userId);
            if (!userStats[log.userId]) {
                userStats[log.userId] = {
                    odId: log.userId,
                    name: log.userName,
                    emoji: log.userEmoji,
                    color: member?.color || '#1CB0F6',
                    points: 0,
                    tasksCompleted: 0,
                };
            }
            userStats[log.userId].points += log.points;
            userStats[log.userId].tasksCompleted += 1;
        });

        // Convert to array and sort
        const result = Object.values(userStats);
        result.sort((a, b) => b.points - a.points);

        // Mark leader
        if (result.length > 0) {
            result[0].isLeader = true;
        }

        return result;
    }, [logs, members, period]);

    // Calculate max points for progress bar scaling
    const maxPoints = Math.max(...leaderboard.map((e) => e.points), 1);

    const periodOptions: { value: Period; label: string }[] = [
        { value: 'day', label: 'Hoy' },
        { value: 'week', label: 'Semana' },
        { value: 'month', label: 'Mes' },
        { value: 'year', label: 'Año' },
    ];

    return (
        <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card">
            <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-lg flex items-center gap-2">
                    <TrendingUp size={20} className="text-primary-500" />
                    Ranking
                </h2>
                <div className="flex gap-1">
                    {periodOptions.map((opt) => (
                        <button
                            key={opt.value}
                            onClick={() => setInternalPeriod(opt.value)}
                            className={`text-xs px-2 py-1 rounded-full transition-colors ${period === opt.value
                                ? 'bg-primary-500 text-white'
                                : 'bg-gray-100 dark:bg-dark-border text-[var(--text-secondary)] hover:bg-gray-200 dark:hover:bg-dark-card'
                                }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            </div>

            {leaderboard.length === 0 ? (
                <div className="text-center py-8 text-[var(--text-secondary)]">
                    <p className="text-sm">Sin actividad en este período</p>
                </div>
            ) : (
                <div className="space-y-3">
                    {leaderboard.map((entry, index) => (
                        <div
                            key={entry.odId}
                            className={`flex items-center gap-3 p-3 rounded-xl transition-all duration-300 ${entry.isLeader
                                ? 'bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 ring-2 ring-yellow-400/50'
                                : 'bg-gray-50 dark:bg-dark-border/50'
                                }`}
                        >
                            {/* Position */}
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${index === 0 ? 'bg-yellow-400 text-yellow-900' :
                                index === 1 ? 'bg-gray-300 text-gray-700' :
                                    index === 2 ? 'bg-orange-400 text-orange-900' :
                                        'bg-gray-200 dark:bg-dark-border text-[var(--text-secondary)]'
                                }`}>
                                {index + 1}
                            </div>

                            {/* Avatar with crown */}
                            <div className="relative">
                                <div
                                    className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${entry.isLeader ? 'ring-4 ring-yellow-400 animate-pulse-glow' : ''
                                        }`}
                                    style={{ backgroundColor: entry.color + '20' }}
                                >
                                    {entry.emoji}
                                </div>
                                {entry.isLeader && (
                                    <Crown
                                        size={20}
                                        className="absolute -top-3 left-1/2 -translate-x-1/2 text-yellow-500 animate-crown-bounce"
                                        fill="currentColor"
                                    />
                                )}
                            </div>

                            {/* Name and stats */}
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className="font-bold truncate">{entry.name}</span>
                                    {entry.isLeader && (
                                        <span className="text-xs bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded-full font-bold">
                                            {period === 'day' ? 'HOY' : 'LÍDER'}
                                        </span>
                                    )}
                                </div>

                                {/* Progress bar */}
                                <div className="mt-1.5 h-2 bg-gray-200 dark:bg-dark-border rounded-full overflow-hidden">
                                    <div
                                        className="h-full rounded-full transition-all duration-500 ease-out"
                                        style={{
                                            width: `${(entry.points / maxPoints) * 100}%`,
                                            backgroundColor: entry.color,
                                        }}
                                    />
                                </div>

                                {!compact && (
                                    <div className="flex items-center gap-2 mt-1 text-xs text-[var(--text-secondary)]">
                                        <span>{entry.tasksCompleted} tareas</span>
                                    </div>
                                )}
                            </div>

                            {/* Points */}
                            <div className="text-right">
                                <div className="font-extrabold text-xl" style={{ color: entry.color }}>
                                    {entry.points}
                                </div>
                                <div className="text-xs text-[var(--text-secondary)]">pts</div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

