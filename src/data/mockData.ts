import { Task, Member, TaskLog, LeaderboardEntry, WeeklyWinner, MonthlyWinner } from '../types';

// Default tasks with icons from lucide-react
export const defaultTasks: Task[] = [
    // Kitchen - first 4 are quick tasks
    { id: '1', name: 'Lavar platos', icon: 'UtensilsCrossed', points: 15, color: '#1CB0F6', category: 'kitchen', isCustom: false, isActive: true, isQuickTask: true },
    { id: '2', name: 'Cocinar', icon: 'ChefHat', points: 40, color: '#FF9600', category: 'kitchen', isCustom: false, isActive: true, isQuickTask: true },
    { id: '3', name: 'Limpiar cocina', icon: 'Sparkles', points: 25, color: '#00CD9C', category: 'kitchen', isCustom: false, isActive: true, isQuickTask: true },
    { id: '4', name: 'Sacar basura', icon: 'Trash2', points: 10, color: '#FF4B4B', category: 'kitchen', isCustom: false, isActive: true, isQuickTask: true },
    { id: '5', name: 'Ordenar nevera', icon: 'Refrigerator', points: 20, color: '#CE82FF', category: 'kitchen', isCustom: false, isActive: true },

    // Cleaning - first 4 are quick tasks
    { id: '6', name: 'Aspirar', icon: 'Wind', points: 25, color: '#1CB0F6', category: 'cleaning', isCustom: false, isActive: true, isQuickTask: true },
    { id: '7', name: 'Fregar suelo', icon: 'Droplets', points: 30, color: '#00CD9C', category: 'cleaning', isCustom: false, isActive: true, isQuickTask: true },
    { id: '8', name: 'Limpiar baño', icon: 'Bath', points: 35, color: '#FF4B7E', category: 'cleaning', isCustom: false, isActive: true, isQuickTask: true },
    { id: '9', name: 'Quitar polvo', icon: 'Feather', points: 15, color: '#CE82FF', category: 'cleaning', isCustom: false, isActive: true },
    { id: '10', name: 'Hacer cama', icon: 'Bed', points: 5, color: '#FF9600', category: 'cleaning', isCustom: false, isActive: true },
    { id: '11', name: 'Ordenar habitación', icon: 'LayoutGrid', points: 20, color: '#1CB0F6', category: 'cleaning', isCustom: false, isActive: true },

    // Laundry
    { id: '12', name: 'Poner lavadora', icon: 'WashingMachine', points: 15, color: '#00CD9C', category: 'laundry', isCustom: false, isActive: true },
    { id: '13', name: 'Tender ropa', icon: 'Shirt', points: 15, color: '#FF4B7E', category: 'laundry', isCustom: false, isActive: true },
    { id: '14', name: 'Planchar', icon: 'Flame', points: 25, color: '#FF9600', category: 'laundry', isCustom: false, isActive: true },
    { id: '15', name: 'Doblar ropa', icon: 'FolderClosed', points: 20, color: '#CE82FF', category: 'laundry', isCustom: false, isActive: true },

    // Outdoor
    { id: '16', name: 'Comprar', icon: 'ShoppingCart', points: 30, color: '#1CB0F6', category: 'outdoor', isCustom: false, isActive: true },
    { id: '17', name: 'Pasear perro', icon: 'Dog', points: 20, color: '#FF9600', category: 'outdoor', isCustom: false, isActive: true },
    { id: '18', name: 'Regar plantas', icon: 'Flower2', points: 10, color: '#00CD9C', category: 'outdoor', isCustom: false, isActive: true },
    { id: '19', name: 'Sacar reciclaje', icon: 'Recycle', points: 15, color: '#58CC02', category: 'outdoor', isCustom: false, isActive: true },

    // Other
    { id: '20', name: 'Pagar facturas', icon: 'Receipt', points: 15, color: '#CE82FF', category: 'other', isCustom: false, isActive: true },

    // Infantil (Child care)
    { id: '21', name: 'Cambiar pañal', icon: 'Baby', points: 10, color: '#FFB6C1', category: 'infantil', isCustom: false, isActive: true },
    { id: '22', name: 'Vestir niño', icon: 'Shirt', points: 15, color: '#FFB6C1', category: 'infantil', isCustom: false, isActive: true },
    { id: '23', name: 'Bañar niño', icon: 'Bath', points: 25, color: '#FFB6C1', category: 'infantil', isCustom: false, isActive: true },
    { id: '24', name: 'Dar de comer', icon: 'UtensilsCrossed', points: 20, color: '#FFB6C1', category: 'infantil', isCustom: false, isActive: true },
    { id: '25', name: 'Preparar biberón', icon: 'GlassWater', points: 10, color: '#FFB6C1', category: 'infantil', isCustom: false, isActive: true },
    { id: '26', name: 'Acostar niño', icon: 'Bed', points: 20, color: '#FFB6C1', category: 'infantil', isCustom: false, isActive: true },
    { id: '27', name: 'Jugar con niño', icon: 'Gamepad2', points: 15, color: '#FFB6C1', category: 'infantil', isCustom: false, isActive: true },
];

// User colors for avatars
export const userColors = [
    '#1CB0F6', // Blue
    '#FF9600', // Orange
    '#FF4B7E', // Pink
    '#CE82FF', // Purple
    '#00CD9C', // Teal
    '#FF4B4B', // Red
    '#58CC02', // Green
    '#FFD700', // Gold
];

// Emoji options for avatars
export const avatarEmojis = [
    '👨', '👩', '🧔', '👱‍♀️', '👴', '👵', '🧑', '👧', '👦',
    '🦸', '🦸‍♀️', '🧙', '🧙‍♀️', '🤴', '👸', '🦊', '🐱', '🐶',
    '🦁', '🐼', '🐨', '🐯', '🦄', '🐲', '🤖', '👽', '🎃',
];

// Mock members for demo
export const mockMembers: Member[] = [
    {
        id: '1',
        odId: 'user1',
        homeId: 'home1',
        name: 'Juan',
        emoji: '👨',
        color: '#1CB0F6',
        isAdmin: true,
        joinedAt: new Date('2024-01-01'),
    },
    {
        id: '2',
        odId: 'user2',
        homeId: 'home1',
        name: 'María',
        emoji: '👩',
        color: '#FF4B7E',
        isAdmin: false,
        joinedAt: new Date('2024-01-02'),
    },
    {
        id: '3',
        odId: 'user3',
        homeId: 'home1',
        name: 'Carlos',
        emoji: '🧔',
        color: '#FF9600',
        isAdmin: false,
        joinedAt: new Date('2024-01-03'),
    },
    {
        id: '4',
        odId: 'user4',
        homeId: 'home1',
        name: 'Ana',
        emoji: '👱‍♀️',
        color: '#CE82FF',
        isAdmin: false,
        joinedAt: new Date('2024-01-04'),
    },
];

// Mock task logs for demo
export const mockTaskLogs: TaskLog[] = [
    {
        id: '1',
        taskId: '1',
        taskName: 'Lavar platos',
        taskIcon: 'UtensilsCrossed',
        userId: 'user1',
        userName: 'Juan',
        userEmoji: '👨',
        homeId: 'home1',
        points: 15,
        completedAt: new Date(Date.now() - 5 * 60 * 1000), // 5 min ago
    },
    {
        id: '2',
        taskId: '2',
        taskName: 'Cocinar',
        taskIcon: 'ChefHat',
        userId: 'user2',
        userName: 'María',
        userEmoji: '👩',
        homeId: 'home1',
        points: 40,
        completedAt: new Date(Date.now() - 30 * 60 * 1000), // 30 min ago
    },
    {
        id: '3',
        taskId: '6',
        taskName: 'Aspirar',
        taskIcon: 'Wind',
        userId: 'user3',
        userName: 'Carlos',
        userEmoji: '🧔',
        homeId: 'home1',
        points: 25,
        completedAt: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
    },
    {
        id: '4',
        taskId: '8',
        taskName: 'Limpiar baño',
        taskIcon: 'Bath',
        userId: 'user1',
        userName: 'Juan',
        userEmoji: '👨',
        homeId: 'home1',
        points: 35,
        completedAt: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
    },
    {
        id: '5',
        taskId: '4',
        taskName: 'Sacar basura',
        taskIcon: 'Trash2',
        userId: 'user4',
        userName: 'Ana',
        userEmoji: '👱‍♀️',
        homeId: 'home1',
        points: 10,
        completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000), // 1 day ago
    },
];

// Calculate mock leaderboard from logs
export const getMockLeaderboard = (): LeaderboardEntry[] => {
    const pointsMap = new Map<string, { points: number; tasks: number }>();

    mockMembers.forEach(member => {
        pointsMap.set(member.odId, { points: 0, tasks: 0 });
    });

    mockTaskLogs.forEach(log => {
        const current = pointsMap.get(log.userId) || { points: 0, tasks: 0 };
        pointsMap.set(log.userId, {
            points: current.points + log.points,
            tasks: current.tasks + 1,
        });
    });

    // Add some extra points for variety
    pointsMap.set('user1', { points: 125, tasks: 8 });
    pointsMap.set('user2', { points: 95, tasks: 5 });
    pointsMap.set('user3', { points: 75, tasks: 4 });
    pointsMap.set('user4', { points: 45, tasks: 3 });

    const leaderboard: LeaderboardEntry[] = mockMembers.map(member => ({
        odId: member.odId,
        name: member.name,
        emoji: member.emoji,
        color: member.color,
        points: pointsMap.get(member.odId)?.points || 0,
        tasksCompleted: pointsMap.get(member.odId)?.tasks || 0,
    }));

    // Sort by points descending
    leaderboard.sort((a, b) => b.points - a.points);

    // Mark the leader
    if (leaderboard.length > 0) {
        leaderboard[0].isLeader = true;
    }

    return leaderboard;
};

// Mock past winners
export const mockWeeklyWinners: WeeklyWinner[] = [
    { odId: 'user1', week: 49, year: 2024, points: 245, tasksCompleted: 18 },
    { odId: 'user2', week: 48, year: 2024, points: 312, tasksCompleted: 22 },
    { odId: 'user1', week: 47, year: 2024, points: 189, tasksCompleted: 14 },
    { odId: 'user3', week: 46, year: 2024, points: 276, tasksCompleted: 19 },
];

export const mockMonthlyWinners: MonthlyWinner[] = [
    { odId: 'user2', month: 11, year: 2024, points: 1245, tasksCompleted: 87 },
    { odId: 'user1', month: 10, year: 2024, points: 1102, tasksCompleted: 76 },
    { odId: 'user1', month: 9, year: 2024, points: 989, tasksCompleted: 68 },
];

// Task categories with display names
export const taskCategories = {
    kitchen: { name: 'Cocina', icon: 'ChefHat', color: '#FF9600' },
    cleaning: { name: 'Limpieza', icon: 'Sparkles', color: '#1CB0F6' },
    laundry: { name: 'Colada', icon: 'Shirt', color: '#FF4B7E' },
    outdoor: { name: 'Exterior', icon: 'Sun', color: '#00CD9C' },
    infantil: { name: 'Infantil', icon: 'Baby', color: '#FFB6C1' },
    other: { name: 'Otros', icon: 'MoreHorizontal', color: '#CE82FF' },
};

// Helper to get week number
export const getWeekNumber = (date: Date): number => {
    const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
    const dayNum = d.getUTCDay() || 7;
    d.setUTCDate(d.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
    return Math.ceil((((d.getTime() - yearStart.getTime()) / 86400000) + 1) / 7);
};

// Helper to get time until next Sunday midnight
export const getTimeUntilSunday = (): { days: number; hours: number; minutes: number; seconds: number } => {
    const now = new Date();
    const dayOfWeek = now.getDay();
    const daysUntilSunday = dayOfWeek === 0 ? 0 : 7 - dayOfWeek;

    const nextSunday = new Date(now);
    nextSunday.setDate(now.getDate() + daysUntilSunday);
    nextSunday.setHours(24, 0, 0, 0);

    const diff = nextSunday.getTime() - now.getTime();

    return {
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((diff % (1000 * 60)) / 1000),
    };
};

// Helper to format relative time
export const formatRelativeTime = (date: Date | string): string => {
    // Handle date strings from localStorage
    const dateObj = typeof date === 'string' ? new Date(date) : date;

    // Check if date is valid
    if (isNaN(dateObj.getTime())) {
        return 'Ahora mismo';
    }

    const now = new Date();
    const diff = now.getTime() - dateObj.getTime();

    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    if (minutes < 1) return 'Ahora mismo';
    if (minutes < 60) return `Hace ${minutes} min`;
    if (hours < 24) return `Hace ${hours}h`;
    if (days === 1) return 'Ayer';
    return `Hace ${days} días`;
};
