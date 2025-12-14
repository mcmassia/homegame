import { LeaderboardEntry } from '../types';
import { Crown, Medal } from 'lucide-react';

interface PodiumProps {
    leaderboard: LeaderboardEntry[];
}

export default function Podium({ leaderboard }: PodiumProps) {
    // Ensure we have at least 3 entries for the podium
    const podiumData = [
        leaderboard[1] || null, // 2nd place (left)
        leaderboard[0] || null, // 1st place (center)
        leaderboard[2] || null, // 3rd place (right)
    ];

    const podiumHeights = ['h-24', 'h-32', 'h-20'];
    const positions = ['2º', '1º', '3º'];
    const medals = [
        { color: '#C0C0C0', icon: Medal }, // Silver
        { color: '#FFD700', icon: Crown }, // Gold
        { color: '#CD7F32', icon: Medal }, // Bronze
    ];

    return (
        <div className="bg-[var(--bg-card)] rounded-2xl p-6 shadow-card">
            <h3 className="font-bold text-lg text-center mb-8">🏆 Podio de la Semana</h3>

            <div className="flex items-end justify-center gap-4">
                {podiumData.map((entry, index) => {
                    if (!entry) {
                        return (
                            <div key={index} className="flex flex-col items-center w-24">
                                <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-dark-border flex items-center justify-center mb-2">
                                    <span className="text-2xl">?</span>
                                </div>
                                <div className={`w-full ${podiumHeights[index]} bg-gray-200 dark:bg-dark-border rounded-t-xl flex items-start justify-center pt-2`}>
                                    <span className="font-bold text-gray-400">{positions[index]}</span>
                                </div>
                            </div>
                        );
                    }

                    const MedalIcon = medals[index].icon;
                    const isWinner = index === 1;

                    return (
                        <div
                            key={entry.odId}
                            className={`flex flex-col items-center w-24 ${isWinner ? 'scale-110 -mt-4' : ''}`}
                        >
                            {/* Medal/Crown */}
                            <MedalIcon
                                size={isWinner ? 32 : 24}
                                className="mb-1"
                                style={{ color: medals[index].color }}
                                fill={medals[index].color}
                            />

                            {/* Avatar */}
                            <div
                                className={`rounded-full flex items-center justify-center mb-2 transition-all ${isWinner
                                        ? 'w-20 h-20 text-4xl ring-4 ring-yellow-400 shadow-lg'
                                        : 'w-16 h-16 text-3xl'
                                    }`}
                                style={{ backgroundColor: entry.color + '30' }}
                            >
                                {entry.emoji}
                            </div>

                            {/* Name */}
                            <p className={`font-bold text-center truncate w-full ${isWinner ? 'text-lg' : 'text-sm'}`}>
                                {entry.name}
                            </p>

                            {/* Points */}
                            <p
                                className={`font-extrabold ${isWinner ? 'text-xl' : 'text-lg'}`}
                                style={{ color: entry.color }}
                            >
                                {entry.points}
                            </p>

                            {/* Podium block */}
                            <div
                                className={`w-full ${podiumHeights[index]} rounded-t-xl flex items-start justify-center pt-3 mt-2`}
                                style={{
                                    backgroundColor: index === 1 ? '#FFD700' : index === 0 ? '#C0C0C0' : '#CD7F32',
                                }}
                            >
                                <span className="font-extrabold text-white text-xl drop-shadow">
                                    {positions[index]}
                                </span>
                            </div>
                        </div>
                    );
                })}
            </div>

            <p className="text-center text-sm text-[var(--text-secondary)] mt-6">
                El podio se actualiza al finalizar cada semana, mes y año
            </p>
        </div>
    );
}
