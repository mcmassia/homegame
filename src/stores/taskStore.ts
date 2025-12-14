import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Task, TaskLog, LeaderboardEntry, WeeklyWinner, MonthlyWinner } from '../types';
import { defaultTasks } from '../data/mockData';
import * as firestoreService from '../lib/firestoreService';
import { useHomeStore } from './homeStore';
import type { Unsubscribe } from 'firebase/firestore';

interface PointsAnimation {
    id: string;
    points: number;
    x: number;
    y: number;
    color: string;
}

interface TaskState {
    tasks: Task[];
    logs: TaskLog[];
    weeklyLeaderboard: LeaderboardEntry[];
    monthlyLeaderboard: LeaderboardEntry[];
    yearlyLeaderboard: LeaderboardEntry[];
    weeklyWinners: WeeklyWinner[];
    monthlyWinners: MonthlyWinner[];
    pointsAnimations: PointsAnimation[];
    loading: boolean;
    unsubscribeLogs: Unsubscribe | null;
    unsubscribeTasks: Unsubscribe | null;
    tasksInitialized: boolean;

    // Actions
    completeTask: (taskId: string, member: { odId: string; name: string; emoji: string; color: string }, position?: { x: number; y: number }) => void;
    addCustomTask: (task: Omit<Task, 'id' | 'isCustom'>) => Promise<void>;
    updateTask: (taskId: string, updates: Partial<Task>) => Promise<void>;
    deleteTask: (taskId: string) => Promise<void>;
    toggleTaskActive: (taskId: string) => void;
    toggleQuickTask: (taskId: string) => void;
    clearPointsAnimation: (id: string) => void;
    refreshLeaderboard: () => void;
    getLeaderboard: (period: 'day' | 'week' | 'month' | 'year') => LeaderboardEntry[];
    loadTaskLogs: (homeId: string) => void;
    loadTasks: (homeId: string) => void;
    initializeTasks: (homeId: string) => Promise<void>;
    cleanup: () => void;
}

export const useTaskStore = create<TaskState>()(
    persist(
        (set, get) => ({
            tasks: defaultTasks,
            logs: [],
            weeklyLeaderboard: [],
            monthlyLeaderboard: [],
            yearlyLeaderboard: [],
            weeklyWinners: [],
            monthlyWinners: [],
            pointsAnimations: [],
            loading: false,
            unsubscribeLogs: null,
            unsubscribeTasks: null,
            tasksInitialized: false,

            completeTask: async (taskId, member, position) => {
                const task = get().tasks.find((t) => t.id === taskId);
                if (!task) return;

                const homeId = useHomeStore.getState().currentHome?.id;
                if (!homeId) {
                    console.error('No home selected');
                    return;
                }

                // Add points animation immediately for responsiveness
                const animation: PointsAnimation = {
                    id: `anim_${Date.now()}`,
                    points: task.points,
                    x: position?.x || window.innerWidth / 2,
                    y: position?.y || window.innerHeight / 2,
                    color: task.color,
                };

                set((state) => ({
                    pointsAnimations: [...state.pointsAnimations, animation],
                }));

                // Auto-clear animation after 1 second
                setTimeout(() => {
                    get().clearPointsAnimation(animation.id);
                }, 1000);

                // Save log to Firestore
                try {
                    await firestoreService.addTaskLog(homeId, {
                        taskId: task.id,
                        taskName: task.name,
                        taskIcon: task.icon,
                        userId: member.odId,
                        userName: member.name,
                        userEmoji: member.emoji,
                        homeId,
                        points: task.points,
                    });
                } catch (error) {
                    console.error('Error saving task log:', error);
                }
            },

            addCustomTask: async (taskData) => {
                const homeId = useHomeStore.getState().currentHome?.id;
                if (!homeId) {
                    console.error('No home selected');
                    return;
                }

                set({ loading: true });
                try {
                    const task: Task = {
                        ...taskData,
                        id: `task_${Date.now()}`,
                        isCustom: true,
                    };

                    // Save to Firestore (will update via subscription)
                    await firestoreService.saveTask(homeId, task);
                    set({ loading: false });
                } catch (error) {
                    set({ loading: false });
                    throw error;
                }
            },

            updateTask: async (taskId, updates) => {
                const homeId = useHomeStore.getState().currentHome?.id;
                if (!homeId) {
                    console.error('No home selected');
                    return;
                }

                set({ loading: true });
                try {
                    await firestoreService.updateTask(homeId, taskId, updates);
                    set({ loading: false });
                } catch (error) {
                    set({ loading: false });
                    throw error;
                }
            },

            deleteTask: async (taskId) => {
                const homeId = useHomeStore.getState().currentHome?.id;
                if (!homeId) {
                    console.error('No home selected');
                    return;
                }

                set({ loading: true });
                try {
                    await firestoreService.deleteTask(homeId, taskId);
                    set({ loading: false });
                } catch (error) {
                    set({ loading: false });
                    throw error;
                }
            },

            toggleTaskActive: async (taskId) => {
                const task = get().tasks.find((t) => t.id === taskId);
                if (!task) return;

                const homeId = useHomeStore.getState().currentHome?.id;
                if (!homeId) {
                    // Fallback to local-only update
                    set((state) => ({
                        tasks: state.tasks.map((t) =>
                            t.id === taskId ? { ...t, isActive: !t.isActive } : t
                        ),
                    }));
                    return;
                }

                try {
                    await firestoreService.updateTask(homeId, taskId, { isActive: !task.isActive });
                } catch (error) {
                    console.error('Error toggling task active:', error);
                }
            },

            toggleQuickTask: async (taskId) => {
                const task = get().tasks.find((t) => t.id === taskId);
                if (!task) return;

                const homeId = useHomeStore.getState().currentHome?.id;
                if (!homeId) {
                    // Fallback to local-only update
                    set((state) => ({
                        tasks: state.tasks.map((t) =>
                            t.id === taskId ? { ...t, isQuickTask: !t.isQuickTask } : t
                        ),
                    }));
                    return;
                }

                try {
                    await firestoreService.updateTask(homeId, taskId, { isQuickTask: !task.isQuickTask });
                } catch (error) {
                    console.error('Error toggling quick task:', error);
                }
            },

            clearPointsAnimation: (id) => {
                set((state) => ({
                    pointsAnimations: state.pointsAnimations.filter((a) => a.id !== id),
                }));
            },

            refreshLeaderboard: () => {
                console.log('Leaderboard refreshed from logs');
            },

            getLeaderboard: (period) => {
                const state = get();
                const logs = state.logs;
                const members = useHomeStore.getState().members;
                const now = new Date();

                const filteredLogs = logs.filter((log) => {
                    const logDate = new Date(log.completedAt);
                    switch (period) {
                        case 'day':
                            return logDate.toDateString() === now.toDateString();
                        case 'week': {
                            const weekAgo = new Date(now);
                            weekAgo.setDate(weekAgo.getDate() - 7);
                            return logDate >= weekAgo;
                        }
                        case 'month': {
                            return logDate.getMonth() === now.getMonth() &&
                                logDate.getFullYear() === now.getFullYear();
                        }
                        case 'year':
                            return logDate.getFullYear() === now.getFullYear();
                        default:
                            return true;
                    }
                });

                const userStats: Record<string, LeaderboardEntry> = {};
                filteredLogs.forEach((log) => {
                    const member = members.find((m) => m.odId === log.userId);
                    if (!userStats[log.userId]) {
                        userStats[log.userId] = {
                            odId: log.userId,
                            name: log.userName,
                            emoji: log.userEmoji,
                            color: member?.color || '#1CB0F6',
                            points: 0,
                            tasksCompleted: 0,
                        };
                    }
                    userStats[log.userId].points += log.points;
                    userStats[log.userId].tasksCompleted += 1;
                });

                const leaderboard = Object.values(userStats);
                leaderboard.sort((a, b) => b.points - a.points);

                if (leaderboard.length > 0) {
                    leaderboard[0].isLeader = true;
                }

                return leaderboard;
            },

            loadTaskLogs: (homeId) => {
                const { unsubscribeLogs } = get();
                if (unsubscribeLogs) {
                    unsubscribeLogs();
                }

                const unsubscribe = firestoreService.subscribeToTaskLogs(homeId, (logs) => {
                    set({ logs });
                });

                set({ unsubscribeLogs: unsubscribe });
            },

            loadTasks: (homeId) => {
                const { unsubscribeTasks } = get();
                if (unsubscribeTasks) {
                    unsubscribeTasks();
                }

                const unsubscribe = firestoreService.subscribeToTasks(homeId, (tasks) => {
                    if (tasks.length > 0) {
                        set({ tasks, tasksInitialized: true });
                    }
                });

                set({ unsubscribeTasks: unsubscribe });
            },

            // Initialize tasks from default if none exist in Firestore
            initializeTasks: async (homeId) => {
                try {
                    const existingTasks = await firestoreService.getTasks(homeId);
                    if (existingTasks.length === 0) {
                        // No tasks in Firestore, save default tasks
                        console.log('Initializing default tasks in Firestore...');
                        await firestoreService.saveTasks(homeId, defaultTasks);
                    }
                } catch (error) {
                    console.error('Error initializing tasks:', error);
                }
            },

            cleanup: () => {
                const { unsubscribeLogs, unsubscribeTasks } = get();
                if (unsubscribeLogs) {
                    unsubscribeLogs();
                }
                if (unsubscribeTasks) {
                    unsubscribeTasks();
                }
                set({ unsubscribeLogs: null, unsubscribeTasks: null });
            },
        }),
        {
            name: 'homegame-tasks',
            partialize: (state) => ({
                // Don't persist tasks or logs, they come from Firestore
            }),
        }
    )
);
