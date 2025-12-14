import { useTaskStore } from '../stores/taskStore';
import { useHomeStore } from '../stores/homeStore';
import { Trophy, Medal, Calendar } from 'lucide-react';

export default function WinnersHistory() {
    const weeklyWinners = useTaskStore((state) => state.weeklyWinners);
    const monthlyWinners = useTaskStore((state) => state.monthlyWinners);
    const members = useHomeStore((state) => state.members);

    const getMemberById = (odId: string) => members.find((m) => m.odId === odId);

    const monthNames = [
        'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
        'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
    ];

    return (
        <div className="space-y-4">
            {/* Monthly Winners */}
            <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card">
                <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
                    <Trophy size={20} className="text-yellow-500" />
                    Ganadores Mensuales
                </h3>

                <div className="space-y-3">
                    {monthlyWinners.slice(0, 3).map((winner, index) => {
                        const member = getMemberById(winner.odId);
                        if (!member) return null;

                        return (
                            <div
                                key={`${winner.month}-${winner.year}`}
                                className="flex items-center gap-3 p-3 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded-xl"
                            >
                                <div className="relative">
                                    <div
                                        className="w-12 h-12 rounded-full flex items-center justify-center text-2xl"
                                        style={{ backgroundColor: member.color + '30' }}
                                    >
                                        {member.emoji}
                                    </div>
                                    {index === 0 && (
                                        <Medal
                                            size={20}
                                            className="absolute -top-2 -right-2 text-yellow-500"
                                            fill="currentColor"
                                        />
                                    )}
                                </div>

                                <div className="flex-1">
                                    <p className="font-bold">{member.name}</p>
                                    <p className="text-xs text-[var(--text-secondary)]">
                                        {monthNames[winner.month]} {winner.year}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="font-bold text-lg" style={{ color: member.color }}>
                                        {winner.points}
                                    </p>
                                    <p className="text-xs text-[var(--text-secondary)]">
                                        {winner.tasksCompleted} tareas
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Weekly Winners */}
            <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card">
                <h3 className="font-bold text-lg flex items-center gap-2 mb-4">
                    <Calendar size={20} className="text-primary-500" />
                    Ganadores Semanales
                </h3>

                <div className="space-y-2">
                    {weeklyWinners.slice(0, 5).map((winner) => {
                        const member = getMemberById(winner.odId);
                        if (!member) return null;

                        return (
                            <div
                                key={`${winner.week}-${winner.year}`}
                                className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-dark-border/50 rounded-xl"
                            >
                                <div
                                    className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                                    style={{ backgroundColor: member.color + '30' }}
                                >
                                    {member.emoji}
                                </div>

                                <div className="flex-1">
                                    <p className="font-semibold">{member.name}</p>
                                    <p className="text-xs text-[var(--text-secondary)]">
                                        Semana {winner.week}, {winner.year}
                                    </p>
                                </div>

                                <div className="text-right">
                                    <p className="font-bold" style={{ color: member.color }}>
                                        {winner.points} pts
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
