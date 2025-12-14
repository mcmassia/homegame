import { useEffect, useMemo } from 'react';
import { useHomeStore } from '../stores/homeStore';
import { useAuthStore } from '../stores/authStore';
import { useTaskStore } from '../stores/taskStore';
import { formatRelativeTime } from '../data/mockData';
import { Clock, ChevronDown } from 'lucide-react';
import { useState } from 'react';

export default function UserStatus() {
    const { members, selectedMemberId, selectMember } = useHomeStore();
    const user = useAuthStore((state) => state.user);
    const logs = useTaskStore((state) => state.logs);
    const [showOthers, setShowOthers] = useState(false);

    // Auto-select current user on mount
    useEffect(() => {
        if (user && members.length > 0) {
            const currentUserMember = members.find((m) => m.odId === user.id);
            if (currentUserMember && selectedMemberId !== currentUserMember.odId) {
                selectMember(currentUserMember.odId);
            }
        }
    }, [user, members, selectedMemberId, selectMember]);

    const currentMember = useMemo(
        () => members.find((m) => m.odId === user?.id),
        [members, user]
    );

    const otherMembers = useMemo(
        () => members.filter((m) => m.odId !== user?.id),
        [members, user]
    );

    // Get last task for current user
    const lastTask = useMemo(() => {
        if (!currentMember) return null;
        const userLogs = logs.filter((log) => log.userId === currentMember.odId);
        return userLogs.length > 0 ? userLogs[0] : null;
    }, [logs, currentMember]);

    // Get last task for a specific member (for viewing)
    const getLastTaskForMember = (memberId: string) => {
        const memberLogs = logs.filter((log) => log.userId === memberId);
        return memberLogs.length > 0 ? memberLogs[0] : null;
    };

    if (!currentMember) {
        return null;
    }

    return (
        <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card">
            {/* Current User Info */}
            <div className="flex items-center gap-4">
                {/* Avatar */}
                <div
                    className="w-16 h-16 rounded-full flex items-center justify-center text-3xl ring-4 flex-shrink-0"
                    style={{
                        backgroundColor: currentMember.color + '30',
                        ['--tw-ring-color' as string]: currentMember.color,
                    }}
                >
                    {currentMember.emoji}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                        <h2 className="font-bold text-lg truncate">{currentMember.name}</h2>
                        {currentMember.isAdmin && (
                            <span className="text-xs bg-yellow-400 text-yellow-900 px-2 py-0.5 rounded-full font-bold flex-shrink-0">
                                Admin
                            </span>
                        )}
                    </div>

                    {/* Last task info */}
                    {lastTask ? (
                        <div className="flex items-center gap-2 text-sm text-[var(--text-secondary)] mt-1">
                            <Clock size={14} />
                            <span className="truncate">
                                {lastTask.taskName} · {formatRelativeTime(lastTask.completedAt)}
                            </span>
                            <span
                                className="font-bold flex-shrink-0"
                                style={{ color: currentMember.color }}
                            >
                                +{lastTask.points}
                            </span>
                        </div>
                    ) : (
                        <p className="text-sm text-[var(--text-secondary)] mt-1">
                            Sin tareas registradas aún
                        </p>
                    )}
                </div>
            </div>

            {/* Other members toggle (if any) */}
            {otherMembers.length > 0 && (
                <div className="mt-4">
                    <button
                        onClick={() => setShowOthers(!showOthers)}
                        className="flex items-center gap-2 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors w-full"
                    >
                        <ChevronDown
                            size={16}
                            className={`transition-transform ${showOthers ? 'rotate-180' : ''}`}
                        />
                        <span>Ver otros miembros ({otherMembers.length})</span>
                    </button>

                    {showOthers && (
                        <div className="mt-3 space-y-2">
                            {otherMembers.map((member) => {
                                const memberLastTask = getLastTaskForMember(member.odId);
                                return (
                                    <div
                                        key={member.odId}
                                        className="flex items-center gap-3 p-2 rounded-lg bg-[var(--bg-secondary)]"
                                    >
                                        <div
                                            className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                                            style={{ backgroundColor: member.color + '30' }}
                                        >
                                            {member.emoji}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-sm truncate">{member.name}</p>
                                            {memberLastTask ? (
                                                <p className="text-xs text-[var(--text-secondary)] truncate">
                                                    {memberLastTask.taskName} · {formatRelativeTime(memberLastTask.completedAt)}
                                                </p>
                                            ) : (
                                                <p className="text-xs text-[var(--text-secondary)]">
                                                    Sin actividad
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}
