import { useTaskStore } from '../stores/taskStore';
import { useHomeStore } from '../stores/homeStore';
import { formatRelativeTime } from '../data/mockData';
import { History } from 'lucide-react';

interface HistoryLogProps {
    limit?: number;
}

export default function HistoryLog({ limit = 5 }: HistoryLogProps) {
    const logs = useTaskStore((state) => state.logs);
    const members = useHomeStore((state) => state.members);

    const displayLogs = logs.slice(0, limit);

    if (displayLogs.length === 0) {
        return (
            <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card">
                <h2 className="font-bold text-lg flex items-center gap-2 mb-4">
                    <History size={20} className="text-[var(--text-secondary)]" />
                    Historial
                </h2>
                <p className="text-center text-[var(--text-secondary)] py-8">
                    No hay actividad reciente
                </p>
            </div>
        );
    }

    return (
        <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card">
            <h2 className="font-bold text-lg flex items-center gap-2 mb-4">
                <History size={20} className="text-[var(--text-secondary)]" />
                Historial
            </h2>

            <div className="space-y-3">
                {displayLogs.map((log, index) => {
                    const member = members.find((m) => m.odId === log.userId);

                    return (
                        <div
                            key={log.id}
                            className={`flex items-center gap-3 animate-slide-up`}
                            style={{ animationDelay: `${index * 50}ms` }}
                        >
                            {/* Avatar */}
                            <div
                                className="w-10 h-10 rounded-full flex items-center justify-center text-xl flex-shrink-0"
                                style={{ backgroundColor: (member?.color || '#888') + '20' }}
                            >
                                {log.userEmoji}
                            </div>

                            {/* Content */}
                            <div className="flex-1 min-w-0">
                                <p className="text-sm">
                                    <span className="font-bold">{log.userName}</span>
                                    {' '}
                                    <span className="text-[var(--text-secondary)]">{log.taskName.toLowerCase()}</span>
                                </p>
                                <p className="text-xs text-[var(--text-secondary)]">
                                    {formatRelativeTime(log.completedAt)}
                                </p>
                            </div>

                            {/* Points */}
                            <div
                                className="text-sm font-bold px-2 py-1 rounded-lg"
                                style={{
                                    backgroundColor: (member?.color || '#888') + '20',
                                    color: member?.color || '#888',
                                }}
                            >
                                +{log.points}
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
