import * as LucideIcons from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface DynamicIconProps {
    name: string;
    size?: number;
    color?: string;
    className?: string;
}

/**
 * Renders a Lucide icon dynamically by name with proper TypeScript support
 */
export default function DynamicIcon({ name, size = 20, color, className }: DynamicIconProps) {
    // Cast to unknown first, then to the icons record to satisfy TypeScript
    const icons = LucideIcons as unknown as Record<string, LucideIcon>;
    const IconComponent = icons[name];

    if (!IconComponent) {
        return null;
    }

    return (
        <IconComponent
            size={size}
            className={className}
            style={color ? { color } : undefined}
        />
    );
}
