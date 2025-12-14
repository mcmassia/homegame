import { useState } from 'react';
import { useTaskStore } from '../stores/taskStore';
import { useHomeStore } from '../stores/homeStore';
import Leaderboard from '../components/Leaderboard';
import WinnersHistory from '../components/WinnersHistory';
import Podium from '../components/Podium';
import { BarChart3, Trophy, Calendar } from 'lucide-react';
import { TimePeriod } from '../types';

type Tab = 'current' | 'winners' | 'podium';

export default function StatsPage() {
    const [activeTab, setActiveTab] = useState<Tab>('current');
    const [period, setPeriod] = useState<TimePeriod>('week');
    const weeklyLeaderboard = useTaskStore((state) => state.weeklyLeaderboard);
    const members = useHomeStore((state) => state.members);

    const totalPoints = weeklyLeaderboard.reduce((sum, e) => sum + e.points, 0);
    const totalTasks = weeklyLeaderboard.reduce((sum, e) => sum + e.tasksCompleted, 0);

    const tabs = [
        { id: 'current' as Tab, label: 'Actual', icon: BarChart3 },
        { id: 'winners' as Tab, label: 'Historial', icon: Calendar },
        { id: 'podium' as Tab, label: 'Podio', icon: Trophy },
    ];

    const periods: { id: TimePeriod; label: string }[] = [
        { id: 'week', label: 'Semana' },
        { id: 'month', label: 'Mes' },
        { id: 'year', label: 'Año' },
    ];

    return (
        <div className="p-4 max-w-lg mx-auto">
            <h1 className="text-2xl font-bold mb-4">Estadísticas</h1>

            {/* Summary cards */}
            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl p-4 text-white">
                    <p className="text-sm opacity-80">Total Puntos</p>
                    <p className="text-3xl font-bold">{totalPoints}</p>
                    <p className="text-xs opacity-70 mt-1">Esta semana</p>
                </div>
                <div className="bg-gradient-to-br from-user-blue to-blue-600 rounded-2xl p-4 text-white">
                    <p className="text-sm opacity-80">Tareas Completadas</p>
                    <p className="text-3xl font-bold">{totalTasks}</p>
                    <p className="text-xs opacity-70 mt-1">{members.length} miembros</p>
                </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-4 bg-[var(--bg-card)] p-1 rounded-xl">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-lg font-semibold text-sm transition-all ${activeTab === tab.id
                                ? 'bg-primary-500 text-white'
                                : 'text-[var(--text-secondary)] hover:bg-gray-100 dark:hover:bg-dark-border'
                            }`}
                    >
                        <tab.icon size={16} />
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Period selector (only for current) */}
            {activeTab === 'current' && (
                <div className="flex gap-2 mb-4">
                    {periods.map((p) => (
                        <button
                            key={p.id}
                            onClick={() => setPeriod(p.id)}
                            className={`flex-1 py-2 px-4 rounded-xl font-semibold text-sm transition-all ${period === p.id
                                    ? 'bg-gray-900 dark:bg-white text-white dark:text-gray-900'
                                    : 'bg-gray-100 dark:bg-dark-border text-[var(--text-secondary)]'
                                }`}
                        >
                            {p.label}
                        </button>
                    ))}
                </div>
            )}

            {/* Content */}
            {activeTab === 'current' && <Leaderboard period={period} />}
            {activeTab === 'winners' && <WinnersHistory />}
            {activeTab === 'podium' && <Podium leaderboard={weeklyLeaderboard.slice(0, 3)} />}
        </div>
    );
}
