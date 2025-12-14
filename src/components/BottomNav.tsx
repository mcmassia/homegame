import { NavLink } from 'react-router-dom';
import { Home, ListTodo, BarChart3, User } from 'lucide-react';

const navItems = [
    { to: '/', icon: Home, label: 'Inicio' },
    { to: '/tasks', icon: ListTodo, label: 'Tareas' },
    { to: '/stats', icon: BarChart3, label: 'Stats' },
    { to: '/profile', icon: User, label: 'Perfil' },
];

export default function BottomNav() {
    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-[var(--bg-card)] border-t border-[var(--border-color)] nav-safe z-50">
            <div className="flex justify-around items-center h-16 max-w-lg mx-auto">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        className={({ isActive }) =>
                            `flex flex-col items-center justify-center flex-1 h-full transition-all duration-200 no-select ${isActive
                                ? 'text-primary-500'
                                : 'text-[var(--text-secondary)] hover:text-primary-400'
                            }`
                        }
                    >
                        {({ isActive }) => (
                            <>
                                <item.icon
                                    size={24}
                                    strokeWidth={isActive ? 2.5 : 2}
                                    className={`transition-transform duration-200 ${isActive ? 'scale-110' : ''
                                        }`}
                                />
                                <span className={`text-xs mt-1 font-semibold ${isActive ? 'font-bold' : ''}`}>
                                    {item.label}
                                </span>
                            </>
                        )}
                    </NavLink>
                ))}
            </div>
        </nav>
    );
}
