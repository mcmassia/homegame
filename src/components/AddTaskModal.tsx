import { useState } from 'react';
import { useTaskStore } from '../stores/taskStore';
import { useCategoryStore } from '../stores/categoryStore';
import { Task } from '../types';
import { userColors } from '../data/mockData';
import { X } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

interface AddTaskModalProps {
    task?: Task | null;
    onClose: () => void;
}

// Available icons for tasks - including child-friendly ones
const availableIcons = [
    'UtensilsCrossed', 'ChefHat', 'Sparkles', 'Trash2', 'Wind', 'Droplets',
    'Bath', 'Feather', 'Bed', 'LayoutGrid', 'WashingMachine', 'Shirt',
    'Flame', 'FolderClosed', 'ShoppingCart', 'Dog', 'Flower2', 'Recycle',
    'Receipt', 'Car', 'Wrench', 'Package', 'Mail', 'Phone', 'Laptop',
    'Baby', 'GlassWater', 'Gamepad2', 'Heart', 'Star', 'Music', 'Book',
    'Refrigerator', 'Sun', 'Moon', 'Cookie', 'Milk', 'Apple', 'Carrot',
];

export default function AddTaskModal({ task, onClose }: AddTaskModalProps) {
    const addCustomTask = useTaskStore((state) => state.addCustomTask);
    const updateTask = useTaskStore((state) => state.updateTask);
    const categories = useCategoryStore((state) => state.categories);

    const [name, setName] = useState(task?.name || '');
    const [points, setPoints] = useState(task?.points || 15);
    const [category, setCategory] = useState(task?.category || 'other');
    const [icon, setIcon] = useState(task?.icon || 'Sparkles');
    const [color, setColor] = useState(task?.color || userColors[0]);
    const [loading, setLoading] = useState(false);

    const isEditing = !!task;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        setLoading(true);
        try {
            if (isEditing && task) {
                await updateTask(task.id, { name, points, category, icon, color });
            } else {
                await addCustomTask({
                    name,
                    points,
                    category,
                    icon,
                    color,
                    isActive: true,
                });
            }
            onClose();
        } catch (error) {
            console.error('Error saving task:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
            <div className="bg-[var(--bg-card)] rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-slide-up">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
                    <h2 className="text-xl font-bold">
                        {isEditing ? 'Editar Tarea' : 'Nueva Tarea'}
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-border transition-colors"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Nombre</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej: Limpiar ventanas"
                            className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-transparent focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                            required
                        />
                    </div>

                    {/* Points */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Puntos: {points}</label>
                        <input
                            type="range"
                            min="5"
                            max="100"
                            step="5"
                            value={points}
                            onChange={(e) => setPoints(Number(e.target.value))}
                            className="w-full accent-primary-500"
                        />
                        <div className="flex justify-between text-xs text-[var(--text-secondary)] mt-1">
                            <span>5</span>
                            <span>50</span>
                            <span>100</span>
                        </div>
                    </div>

                    {/* Category - now using dynamic categories */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Categoría</label>
                        <div className="grid grid-cols-3 gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat.id}
                                    type="button"
                                    onClick={() => setCategory(cat.id)}
                                    className={`p-2 rounded-xl text-sm font-medium transition-all ${category === cat.id
                                            ? 'ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                            : 'bg-gray-100 dark:bg-dark-border hover:bg-gray-200 dark:hover:bg-dark-card'
                                        }`}
                                >
                                    {cat.name}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Icon */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Icono</label>
                        <div className="grid grid-cols-6 gap-2 max-h-32 overflow-y-auto p-1">
                            {availableIcons.map((iconName) => {
                                const IconComp = (LucideIcons as Record<string, React.FC<{ size?: number; className?: string }>>)[iconName];
                                if (!IconComp) return null;

                                return (
                                    <button
                                        key={iconName}
                                        type="button"
                                        onClick={() => setIcon(iconName)}
                                        className={`p-3 rounded-xl transition-all ${icon === iconName
                                                ? 'ring-2 ring-primary-500 bg-primary-50 dark:bg-primary-900/20'
                                                : 'bg-gray-100 dark:bg-dark-border hover:bg-gray-200 dark:hover:bg-dark-card'
                                            }`}
                                    >
                                        <IconComp size={20} style={{ color: icon === iconName ? color : undefined }} />
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Color */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Color</label>
                        <div className="flex gap-2 flex-wrap">
                            {userColors.map((c) => (
                                <button
                                    key={c}
                                    type="button"
                                    onClick={() => setColor(c)}
                                    className={`w-10 h-10 rounded-xl transition-all ${color === c ? 'ring-2 ring-offset-2 ring-gray-400 scale-110' : ''
                                        }`}
                                    style={{ backgroundColor: c }}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Preview */}
                    <div className="p-4 bg-gray-50 dark:bg-dark-border rounded-xl">
                        <p className="text-xs text-[var(--text-secondary)] mb-2">Vista previa:</p>
                        <div className="flex items-center gap-3">
                            <div
                                className="w-12 h-12 rounded-xl flex items-center justify-center"
                                style={{ backgroundColor: color + '20' }}
                            >
                                {(() => {
                                    const PreviewIcon = (LucideIcons as Record<string, React.FC<{ size?: number; className?: string }>>)[icon];
                                    return PreviewIcon ? <PreviewIcon size={24} style={{ color }} /> : null;
                                })()}
                            </div>
                            <div>
                                <p className="font-bold">{name || 'Nombre de tarea'}</p>
                                <p className="text-sm font-bold" style={{ color }}>+{points} pts</p>
                            </div>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading || !name.trim()}
                        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Guardando...' : isEditing ? 'Guardar Cambios' : 'Crear Tarea'}
                    </button>
                </form>
            </div>
        </div>
    );
}
