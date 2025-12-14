import { useMemo } from 'react';
import { useTaskStore } from '../stores/taskStore';
import { useHomeStore } from '../stores/homeStore';
import { useAuthStore } from '../stores/authStore';
import TaskButton from './TaskButton';
import { Zap } from 'lucide-react';

export default function TaskGrid() {
    const allTasks = useTaskStore((state) => state.tasks);
    const completeTask = useTaskStore((state) => state.completeTask);
    const members = useHomeStore((state) => state.members);
    const user = useAuthStore((state) => state.user);

    // Get current member based on authenticated user
    const currentMember = useMemo(
        () => members.find((m) => m.odId === user?.id),
        [members, user]
    );

    // Filter only quick tasks that are active
    const quickTasks = useMemo(
        () => allTasks.filter((t) => t.isActive && t.isQuickTask),
        [allTasks]
    );

    const handleTaskClick = (taskId: string, event: React.MouseEvent) => {
        if (!currentMember) return;

        const rect = event.currentTarget.getBoundingClientRect();
        const position = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2,
        };

        completeTask(
            taskId,
            {
                odId: currentMember.odId,
                name: currentMember.name,
                emoji: currentMember.emoji,
                color: currentMember.color,
            },
            position
        );
    };

    if (quickTasks.length === 0) {
        return null; // Don't show if no quick tasks configured
    }

    return (
        <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card">
            <h2 className="font-bold text-lg flex items-center gap-2 mb-4">
                <Zap size={20} className="text-yellow-500" />
                Registro Rápido
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {quickTasks.map((task) => (
                    <TaskButton
                        key={task.id}
                        task={task}
                        onClick={(e) => handleTaskClick(task.id, e)}
                        disabled={!currentMember}
                    />
                ))}
            </div>
        </div>
    );
}

