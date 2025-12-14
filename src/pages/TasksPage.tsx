import { useState } from 'react';
import { useTaskStore } from '../stores/taskStore';
import { useCategoryStore } from '../stores/categoryStore';
import { useHomeStore } from '../stores/homeStore';
import { useAuthStore } from '../stores/authStore';
import { Task, Category } from '../types';
import * as LucideIcons from 'lucide-react';
import { ChevronDown, ChevronUp, Plus, Pencil, Trash2, FolderPlus, Zap } from 'lucide-react';
import AddTaskModal from '../components/AddTaskModal';
import CategoryEditorModal from '../components/CategoryEditorModal';

export default function TasksPage() {
    const tasks = useTaskStore((state) => state.tasks);
    const toggleTaskActive = useTaskStore((state) => state.toggleTaskActive);
    const toggleQuickTask = useTaskStore((state) => state.toggleQuickTask);
    const deleteTask = useTaskStore((state) => state.deleteTask);
    const categories = useCategoryStore((state) => state.categories);
    const members = useHomeStore((state) => state.members);
    const user = useAuthStore((state) => state.user);

    const [expandedCategories, setExpandedCategories] = useState<string[]>(['kitchen', 'cleaning', 'infantil']);
    const [showAddTaskModal, setShowAddTaskModal] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [showCategoryModal, setShowCategoryModal] = useState(false);
    const [editingCategory, setEditingCategory] = useState<Category | null>(null);

    // Check if current user is admin
    const currentMember = members.find((m) => m.odId === user?.id);
    const isAdmin = currentMember?.isAdmin ?? false;

    const toggleCategory = (categoryId: string) => {
        setExpandedCategories((prev) =>
            prev.includes(categoryId)
                ? prev.filter((c) => c !== categoryId)
                : [...prev, categoryId]
        );
    };

    // Group tasks by category
    const tasksByCategory = tasks.reduce((acc, task) => {
        const cat = task.category || 'other';
        if (!acc[cat]) acc[cat] = [];
        acc[cat].push(task);
        return acc;
    }, {} as Record<string, Task[]>);

    const handleEditCategory = (category: Category, e: React.MouseEvent) => {
        e.stopPropagation();
        setEditingCategory(category);
        setShowCategoryModal(true);
    };

    const handleDeleteTask = async (taskId: string, e: React.MouseEvent) => {
        e.stopPropagation();
        if (confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
            await deleteTask(taskId);
        }
    };

    return (
        <div className="p-4 max-w-lg mx-auto">
            <div className="flex items-center justify-between mb-4">
                <h1 className="text-2xl font-bold">Tareas</h1>
                {isAdmin && (
                    <div className="flex gap-2">
                        <button
                            onClick={() => {
                                setEditingCategory(null);
                                setShowCategoryModal(true);
                            }}
                            className="btn-secondary flex items-center gap-2 py-2 px-4"
                            title="Nueva categoría"
                        >
                            <FolderPlus size={20} />
                        </button>
                        <button
                            onClick={() => setShowAddTaskModal(true)}
                            className="btn-primary flex items-center gap-2 py-2 px-4"
                        >
                            <Plus size={20} />
                            Nueva
                        </button>
                    </div>
                )}
            </div>

            <div className="space-y-3">
                {categories.map((category) => {
                    const categoryTasks = tasksByCategory[category.id] || [];
                    const isExpanded = expandedCategories.includes(category.id);
                    const IconComponent = (LucideIcons as Record<string, React.FC<{ size?: number; className?: string }>>)[category.icon] || LucideIcons.Folder;

                    return (
                        <div key={category.id} className="bg-[var(--bg-card)] rounded-2xl shadow-card overflow-hidden">
                            {/* Category header */}
                            <button
                                onClick={() => toggleCategory(category.id)}
                                className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-dark-border transition-colors"
                            >
                                <div className="flex items-center gap-3">
                                    <div
                                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                                        style={{ backgroundColor: category.color + '20' }}
                                    >
                                        <IconComponent size={20} style={{ color: category.color }} />
                                    </div>
                                    <div className="text-left">
                                        <h3 className="font-bold">{category.name}</h3>
                                        <p className="text-xs text-[var(--text-secondary)]">
                                            {categoryTasks.length} tareas
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    {isAdmin && (
                                        <button
                                            onClick={(e) => handleEditCategory(category, e)}
                                            className="p-2 rounded-lg bg-gray-100 dark:bg-dark-border text-[var(--text-secondary)] hover:text-primary-500 transition-colors"
                                            title="Editar categoría"
                                        >
                                            <Pencil size={14} />
                                        </button>
                                    )}
                                    {isExpanded ? (
                                        <ChevronUp size={20} className="text-[var(--text-secondary)]" />
                                    ) : (
                                        <ChevronDown size={20} className="text-[var(--text-secondary)]" />
                                    )}
                                </div>
                            </button>

                            {/* Tasks list */}
                            {isExpanded && categoryTasks.length > 0 && (
                                <div className="border-t border-[var(--border-color)]">
                                    {categoryTasks.map((task) => {
                                        const TaskIcon = (LucideIcons as Record<string, React.FC<{ size?: number; className?: string }>>)[task.icon] || LucideIcons.CircleDot;

                                        return (
                                            <div
                                                key={task.id}
                                                className={`flex items-center gap-3 p-4 border-b border-[var(--border-color)] last:border-b-0 ${!task.isActive ? 'opacity-50' : ''
                                                    }`}
                                            >
                                                <div
                                                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                                                    style={{ backgroundColor: task.color + '20' }}
                                                >
                                                    <TaskIcon size={20} style={{ color: task.color }} />
                                                </div>

                                                <div className="flex-1 min-w-0">
                                                    <p className="font-semibold truncate">{task.name}</p>
                                                    <p className="text-sm font-bold" style={{ color: task.color }}>
                                                        +{task.points} pts
                                                    </p>
                                                </div>

                                                {isAdmin && (
                                                    <div className="flex items-center gap-1">
                                                        {/* Toggle Quick Task */}
                                                        <button
                                                            onClick={() => toggleQuickTask(task.id)}
                                                            className={`p-2 rounded-lg transition-colors ${task.isQuickTask
                                                                ? 'bg-yellow-100 text-yellow-600 dark:bg-yellow-900/30'
                                                                : 'bg-gray-100 text-gray-400 dark:bg-dark-border'
                                                                }`}
                                                            title={task.isQuickTask ? 'Quitar de Registro Rápido' : 'Añadir a Registro Rápido'}
                                                        >
                                                            <Zap size={16} />
                                                        </button>

                                                        {/* Toggle active */}
                                                        <button
                                                            onClick={() => toggleTaskActive(task.id)}
                                                            className={`p-2 rounded-lg transition-colors ${task.isActive
                                                                ? 'bg-green-100 text-green-600 dark:bg-green-900/30'
                                                                : 'bg-gray-100 text-gray-400 dark:bg-dark-border'
                                                                }`}
                                                            title={task.isActive ? 'Desactivar tarea' : 'Activar tarea'}
                                                        >
                                                            {task.isActive ? '✓' : '○'}
                                                        </button>

                                                        {/* Edit - now available for ALL tasks */}
                                                        <button
                                                            onClick={() => setEditingTask(task)}
                                                            className="p-2 rounded-lg bg-gray-100 dark:bg-dark-border text-[var(--text-secondary)] hover:text-primary-500 transition-colors"
                                                        >
                                                            <Pencil size={16} />
                                                        </button>

                                                        {/* Delete - now available for ALL tasks */}
                                                        <button
                                                            onClick={(e) => handleDeleteTask(task.id, e)}
                                                            className="p-2 rounded-lg bg-gray-100 dark:bg-dark-border text-[var(--text-secondary)] hover:text-red-500 transition-colors"
                                                        >
                                                            <Trash2 size={16} />
                                                        </button>
                                                    </div>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>

            {/* Add/Edit Task Modal */}
            {(showAddTaskModal || editingTask) && (
                <AddTaskModal
                    task={editingTask}
                    onClose={() => {
                        setShowAddTaskModal(false);
                        setEditingTask(null);
                    }}
                />
            )}

            {/* Category Editor Modal */}
            {showCategoryModal && (
                <CategoryEditorModal
                    category={editingCategory}
                    onClose={() => {
                        setShowCategoryModal(false);
                        setEditingCategory(null);
                    }}
                />
            )}
        </div>
    );
}
