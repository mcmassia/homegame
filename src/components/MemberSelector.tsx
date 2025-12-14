import { useHomeStore } from '../stores/homeStore';
import { Check } from 'lucide-react';

export default function MemberSelector() {
    const { members, selectedMemberId, selectMember } = useHomeStore();

    return (
        <div className="bg-[var(--bg-card)] rounded-2xl p-4 shadow-card">
            <h2 className="font-bold text-sm text-[var(--text-secondary)] mb-3 uppercase tracking-wide">
                ¿Quién eres?
            </h2>

            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scroll-touch">
                {members.map((member) => {
                    const isSelected = selectedMemberId === member.odId;

                    return (
                        <button
                            key={member.odId}
                            onClick={() => selectMember(member.odId)}
                            className={`flex-shrink-0 flex flex-col items-center p-3 rounded-xl transition-all duration-200 min-w-[80px] ${isSelected
                                    ? 'ring-4 scale-105 shadow-lg'
                                    : 'hover:bg-gray-100 dark:hover:bg-dark-border active:scale-95'
                                }`}
                            style={{
                                backgroundColor: isSelected ? member.color + '20' : undefined,
                                ringColor: isSelected ? member.color : undefined,
                                ['--tw-ring-color' as string]: member.color,
                            }}
                        >
                            <div className="relative">
                                <div
                                    className="w-14 h-14 rounded-full flex items-center justify-center text-3xl transition-transform"
                                    style={{ backgroundColor: member.color + '30' }}
                                >
                                    {member.emoji}
                                </div>
                                {isSelected && (
                                    <div
                                        className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center"
                                        style={{ backgroundColor: member.color }}
                                    >
                                        <Check size={14} className="text-white" strokeWidth={3} />
                                    </div>
                                )}
                            </div>
                            <span className={`mt-2 text-sm font-semibold truncate max-w-full ${isSelected ? 'font-bold' : ''
                                }`}>
                                {member.name}
                            </span>
                        </button>
                    );
                })}
            </div>

            {!selectedMemberId && (
                <p className="text-center text-sm text-[var(--text-secondary)] mt-2 animate-pulse">
                    👆 Selecciona tu avatar para registrar tareas
                </p>
            )}
        </div>
    );
}
