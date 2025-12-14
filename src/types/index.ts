// Types for HomeGame PWA

export interface User {
    id: string;
    email: string;
    displayName: string;
    photoURL?: string;
    createdAt: Date;
}

export interface Home {
    id: string;
    name: string;
    code: string;
    adminId: string;
    createdAt: Date;
    timezone?: string;
}

export interface Member {
    id: string;
    odId: string;
    homeId: string;
    name: string;
    emoji: string;
    color: string;
    isAdmin: boolean;
    joinedAt: Date;
}

export interface Task {
    id: string;
    name: string;
    icon: string;
    points: number;
    color: string;
    category: string;
    isCustom: boolean;
    createdBy?: string;
    homeId?: string;
    isActive: boolean;
    isQuickTask?: boolean; // If true, appears in Quick Registration
}

export interface Category {
    id: string;
    name: string;
    icon: string;
    color: string;
    isCustom: boolean;
}

export interface TaskLog {
    id: string;
    taskId: string;
    taskName: string;
    taskIcon: string;
    userId: string;
    userName: string;
    userEmoji: string;
    homeId: string;
    points: number;
    completedAt: Date;
}

export interface LeaderboardEntry {
    odId: string;
    name: string;
    emoji: string;
    color: string;
    points: number;
    tasksCompleted: number;
    isLeader?: boolean;
}

export interface WeeklyWinner {
    odId: string;
    week: number;
    year: number;
    points: number;
    tasksCompleted: number;
}

export interface MonthlyWinner {
    odId: string;
    month: number;
    year: number;
    points: number;
    tasksCompleted: number;
}

export interface YearlyWinner {
    odId: string;
    year: number;
    points: number;
    tasksCompleted: number;
}

export interface Campaign {
    id: string;
    homeId: string;
    year: number;
    weeklyWinners: WeeklyWinner[];
    monthlyWinners: MonthlyWinner[];
    yearlyWinner?: YearlyWinner;
}

export interface PeriodStats {
    startDate: Date;
    endDate: Date;
    leaderboard: LeaderboardEntry[];
    totalTasks: number;
    totalPoints: number;
}

export type TaskCategory = 'cleaning' | 'kitchen' | 'laundry' | 'outdoor' | 'other';

export type TimePeriod = 'week' | 'month' | 'year';
