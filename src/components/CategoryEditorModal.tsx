import { useState } from 'react';
import { useCategoryStore } from '../stores/categoryStore';
import { Category } from '../types';
import { userColors } from '../data/mockData';
import { X, Trash2 } from 'lucide-react';
import * as LucideIcons from 'lucide-react';

interface CategoryEditorModalProps {
    category?: Category | null;
    onClose: () => void;
}

// Available icons for categories
const availableIcons = [
    'ChefHat', 'Sparkles', 'Shirt', 'Sun', 'Baby', 'MoreHorizontal',
    'Home', 'Heart', 'Star', 'Zap', 'Leaf', 'Music', 'Book', 'Camera',
    'Gift', 'Coffee', 'Briefcase', 'Car', 'Plane', 'Umbrella', 'Moon',
    'Cloud', 'Snowflake', 'Flame', 'Droplets', 'Wind', 'TreePine',
];

export default function CategoryEditorModal({ category, onClose }: CategoryEditorModalProps) {
    const addCategory = useCategoryStore((state) => state.addCategory);
    const updateCategory = useCategoryStore((state) => state.updateCategory);
    const deleteCategory = useCategoryStore((state) => state.deleteCategory);

    const [name, setName] = useState(category?.name || '');
    const [icon, setIcon] = useState(category?.icon || 'Star');
    const [color, setColor] = useState(category?.color || userColors[0]);
    const [loading, setLoading] = useState(false);

    const isEditing = !!category;
    const canDelete = category?.isCustom ?? false;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!name.trim()) return;

        setLoading(true);
        try {
            if (isEditing && category) {
                await updateCategory(category.id, { name, icon, color });
            } else {
                await addCategory({ name, icon, color });
            }
            onClose();
        } catch (error) {
            console.error('Error saving category:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (!category || !canDelete) return;

        if (confirm('¿Estás seguro de que quieres eliminar esta categoría? Las tareas se moverán a "Otros".')) {
            await deleteCategory(category.id);
            onClose();
        }
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50 p-4">
            <div className="bg-[var(--bg-card)] rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto animate-slide-up">
                {/* Header */}
                <div className="flex items-center justify-between p-4 border-b border-[var(--border-color)]">
                    <h2 className="text-xl font-bold">
                        {isEditing ? 'Editar Categoría' : 'Nueva Categoría'}
                    </h2>
                    <div className="flex items-center gap-2">
                        {canDelete && (
                            <button
                                onClick={handleDelete}
                                className="p-2 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/30 text-red-500 transition-colors"
                                title="Eliminar categoría"
                            >
                                <Trash2 size={20} />
                            </button>
                        )}
                        <button
                            onClick={onClose}
                            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-border transition-colors"
                        >
                            <X size={20} />
                        </button>
                    </div>
                </div>

                <form onSubmit={handleSubmit} className="p-4 space-y-4">
                    {/* Name */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Nombre</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Ej: Mascotas"
                            className="w-full px-4 py-3 rounded-xl border border-[var(--border-color)] bg-transparent focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                            required
                        />
                    </div>

                    {/* Icon */}
                    <div>
                        <label className="block text-sm font-semibold mb-2">Icono</label>
                        <div className="grid grid-cols-6 gap-2 max-h-40 overflow-y-auto p-1">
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
                                <p className="font-bold">{name || 'Nombre de categoría'}</p>
                            </div>
                        </div>
                    </div>

                    {/* Submit */}
                    <button
                        type="submit"
                        disabled={loading || !name.trim()}
                        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? 'Guardando...' : isEditing ? 'Guardar Cambios' : 'Crear Categoría'}
                    </button>
                </form>
            </div>
        </div>
    );
}
