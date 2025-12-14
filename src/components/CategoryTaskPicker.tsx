import { useMemo, useState } from 'react';
import { useTaskStore } from '../stores/taskStore';
import { useHomeStore } from '../stores/homeStore';
import { useAuthStore } from '../stores/authStore';
import { taskCategories } from '../data/mockData';
import TaskButton from './TaskButton';
import { ChevronDown, FolderOpen } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

// Dynamic icon component
const DynamicIcon = ({ name, size = 20, color }: { name: string; size?: number; color?: string }) => {
    const IconComponent = (LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number; style?: React.CSSProperties }>>)[name];
    if (!IconComponent) return null;
    return <IconComponent size={size} style={{ color }} />;
};

export default function CategoryTaskPicker() {
    const allTasks = useTaskStore((state) => state.tasks);
    const completeTask = useTaskStore((state) => state.completeTask);
    const members = useHomeStore((state) => state.members);
    const user = useAuthStore((state) => state.user);
    const [expandedCategory, setExpandedCategory] = useState<string | null>(null);

    // Get current member
    const currentMember = useMemo(
        () => members.find((m) => m.odId === user?.id),
        [members, user]
    );

    // Group tasks by category
    const tasksByCategory = useMemo(() => {
        const grouped: Record<string, typeof allTasks> = {};
        Object.keys(taskCategories).forEach((cat) => {
            grouped[cat] = allTasks.filter((t) => t.category === cat && t.isActive);
        });
        return grouped;
    }, [allTasks]);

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

        // Optionally collapse after selecting
        // setExpandedCategory(null);
    };

    const toggleCategory = (categoryId: string) => {
        setExpandedCategory(expandedCategory === categoryId ? null : categoryId);
    };

    return (
        <div className="bg-[var(--bg-card)] rounded-2xl shadow-card overflow-hidden">
            <h2 className="font-bold text-lg flex items-center gap-2 p-4 border-b border-[var(--border-color)]">
                <FolderOpen size={20} className="text-[var(--text-secondary)]" />
                Todas las Tareas
            </h2>

            <div className="divide-y divide-[var(--border-color)]">
                {Object.entries(taskCategories).map(([categoryId, category]) => {
                    const categoryTasks = tasksByCategory[categoryId] || [];
                    const isExpanded = expandedCategory === categoryId;

                    if (categoryTasks.length === 0) return null;

                    return (
                        <div key={categoryId}>
                            {/* Category Header */}
                            <button
                                onClick={() => toggleCategory(categoryId)}
                                className="w-full flex items-center gap-3 p-4 hover:bg-gray-50 dark:hover:bg-dark-border transition-colors"
                            >
                                <div
                                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                                    style={{ backgroundColor: category.color + '20' }}
                                >
                                    <DynamicIcon
                                        name={category.icon}
                                        size={20}
                                        color={category.color}
                                    />
                                </div>
                                <div className="flex-1 text-left">
                                    <p className="font-semibold">{category.name}</p>
                                    <p className="text-xs text-[var(--text-secondary)]">
                                        {categoryTasks.length} tareas
                                    </p>
                                </div>
                                <ChevronDown
                                    size={20}
                                    className={`text-[var(--text-secondary)] transition-transform ${isExpanded ? 'rotate-180' : ''
                                        }`}
                                />
                            </button>

                            {/* Category Tasks (Expanded) */}
                            {isExpanded && (
                                <div className="px-4 pb-4">
                                    <div className="grid grid-cols-3 gap-2">
                                        {categoryTasks.map((task) => (
                                            <TaskButton
                                                key={task.id}
                                                task={task}
                                                onClick={(e) => handleTaskClick(task.id, e)}
                                                disabled={!currentMember}
                                                compact
                                            />
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
