import { useState } from 'react';
import { Task } from '../types';
import * as LucideIcons from 'lucide-react';

interface TaskButtonProps {
    task: Task;
    onClick: (event: React.MouseEvent) => void;
    disabled?: boolean;
    compact?: boolean;
}

export default function TaskButton({ task, onClick, disabled, compact }: TaskButtonProps) {
    const [isPressed, setIsPressed] = useState(false);

    // Get the icon component dynamically
    const IconComponent = (LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>>)[task.icon] || LucideIcons.CircleDot;

    const handleClick = (e: React.MouseEvent) => {
        if (disabled) return;

        setIsPressed(true);
        onClick(e);

        // Reset pressed state after animation
        setTimeout(() => setIsPressed(false), 200);
    };

    if (compact) {
        return (
            <button
                onClick={handleClick}
                disabled={disabled}
                className={`flex flex-col items-center justify-center p-3 rounded-xl transition-all min-h-[80px] ${disabled ? 'opacity-50 cursor-not-allowed' : 'hover:scale-[1.02] active:scale-95'
                    } ${isPressed ? 'scale-95' : ''}`}
                style={{
                    backgroundColor: task.color + '15',
                    borderColor: task.color + '30',
                    borderWidth: '1px',
                }}
            >
                <div className="relative w-full flex justify-center">
                    <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: task.color + '25' }}
                    >
                        <IconComponent size={22} style={{ color: task.color }} />
                    </div>
                    <span
                        className="absolute -top-1 -right-1 px-1.5 py-0.5 rounded-full text-[10px] font-bold text-white"
                        style={{ backgroundColor: task.color }}
                    >
                        +{task.points}
                    </span>
                </div>
                <span className="text-xs font-medium text-center mt-2 leading-tight line-clamp-2">{task.name}</span>
            </button>
        );
    }

    return (
        <button
            onClick={handleClick}
            disabled={disabled}
            className={`task-button relative overflow-hidden group ${disabled ? 'opacity-50 cursor-not-allowed' : ''
                } ${isPressed ? 'scale-90' : ''}`}
            style={{
                backgroundColor: task.color + '15',
                borderColor: task.color + '30',
                borderWidth: '2px',
            }}
        >
            {/* Ripple effect on press */}
            {isPressed && (
                <span
                    className="absolute inset-0 bg-white/30 animate-ping rounded-2xl"
                    style={{ animationDuration: '0.3s' }}
                />
            )}

            {/* Icon */}
            <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-2 transition-transform group-hover:scale-110 group-active:scale-95"
                style={{ backgroundColor: task.color + '25' }}
            >
                <IconComponent size={28} className="transition-colors" style={{ color: task.color }} />
            </div>

            {/* Task name */}
            <span className="text-sm font-semibold text-center leading-tight line-clamp-2">
                {task.name}
            </span>

            {/* Points badge */}
            <div
                className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-bold text-white shadow-sm"
                style={{ backgroundColor: task.color }}
            >
                +{task.points}
            </div>
        </button>
    );
}

