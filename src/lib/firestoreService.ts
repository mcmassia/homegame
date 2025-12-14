import {
    collection,
    doc,
    getDoc,
    getDocs,
    setDoc,
    addDoc,
    updateDoc,
    deleteDoc,
    query,
    where,
    orderBy,
    limit,
    onSnapshot,
    serverTimestamp,
    Timestamp,
    type Unsubscribe,
} from 'firebase/firestore';
import { db } from './firebase';
import type { Home, Member, TaskLog, Task } from '../types';

// ==================== HOMES ====================

export async function createHome(home: Omit<Home, 'id' | 'createdAt'>): Promise<string> {
    const homeRef = doc(collection(db, 'homes'));
    const homeData = {
        ...home,
        createdAt: serverTimestamp(),
    };
    await setDoc(homeRef, homeData);
    return homeRef.id;
}

export async function getHomeByCode(code: string): Promise<(Home & { id: string }) | null> {
    const q = query(collection(db, 'homes'), where('code', '==', code.toUpperCase()));
    const snapshot = await getDocs(q);
    if (snapshot.empty) return null;
    const doc = snapshot.docs[0];
    return { id: doc.id, ...doc.data() } as Home & { id: string };
}

export async function getHome(homeId: string): Promise<(Home & { id: string }) | null> {
    const docRef = doc(db, 'homes', homeId);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) return null;
    return { id: docSnap.id, ...docSnap.data() } as Home & { id: string };
}

// ==================== MEMBERS ====================

export async function addMember(homeId: string, member: Omit<Member, 'id' | 'joinedAt'>): Promise<string> {
    // Use odId as the document ID for easy lookup
    const memberRef = doc(db, 'homes', homeId, 'members', member.odId);
    const memberData = {
        ...member,
        homeId,
        joinedAt: serverTimestamp(),
    };
    await setDoc(memberRef, memberData);
    return member.odId;
}

export async function getMembers(homeId: string): Promise<Member[]> {
    const membersRef = collection(db, 'homes', homeId, 'members');
    const snapshot = await getDocs(membersRef);
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        joinedAt: (doc.data().joinedAt as Timestamp)?.toDate() || new Date(),
    })) as Member[];
}

export async function getMember(homeId: string, odId: string): Promise<Member | null> {
    const docRef = doc(db, 'homes', homeId, 'members', odId);
    const docSnap = await getDoc(docRef);
    if (!docSnap.exists()) return null;
    return {
        id: docSnap.id,
        ...docSnap.data(),
        joinedAt: (docSnap.data().joinedAt as Timestamp)?.toDate() || new Date(),
    } as Member;
}

export function subscribeToMembers(homeId: string, callback: (members: Member[]) => void): Unsubscribe {
    const membersRef = collection(db, 'homes', homeId, 'members');
    return onSnapshot(membersRef, (snapshot) => {
        const members = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            joinedAt: (doc.data().joinedAt as Timestamp)?.toDate() || new Date(),
        })) as Member[];
        callback(members);
    });
}

// ==================== TASK LOGS ====================

export async function addTaskLog(homeId: string, log: Omit<TaskLog, 'id' | 'completedAt'>): Promise<string> {
    const logsRef = collection(db, 'homes', homeId, 'logs');
    const logData = {
        ...log,
        homeId,
        completedAt: serverTimestamp(),
    };
    const docRef = await addDoc(logsRef, logData);
    return docRef.id;
}

export async function getTaskLogs(homeId: string, limitCount = 100): Promise<TaskLog[]> {
    const logsRef = collection(db, 'homes', homeId, 'logs');
    const q = query(logsRef, orderBy('completedAt', 'desc'), limit(limitCount));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
        completedAt: (doc.data().completedAt as Timestamp)?.toDate() || new Date(),
    })) as TaskLog[];
}

export function subscribeToTaskLogs(
    homeId: string,
    callback: (logs: TaskLog[]) => void,
    limitCount = 100
): Unsubscribe {
    const logsRef = collection(db, 'homes', homeId, 'logs');
    const q = query(logsRef, orderBy('completedAt', 'desc'), limit(limitCount));
    return onSnapshot(q, (snapshot) => {
        const logs = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
            completedAt: (doc.data().completedAt as Timestamp)?.toDate() || new Date(),
        })) as TaskLog[];
        callback(logs);
    });
}

// ==================== TASKS ====================

export async function saveTask(homeId: string, task: Task): Promise<void> {
    const taskRef = doc(db, 'homes', homeId, 'tasks', task.id);
    await setDoc(taskRef, task);
}

export async function saveTasks(homeId: string, tasks: Task[]): Promise<void> {
    // Batch save all tasks
    for (const task of tasks) {
        await saveTask(homeId, task);
    }
}

export async function getTasks(homeId: string): Promise<Task[]> {
    const tasksRef = collection(db, 'homes', homeId, 'tasks');
    const snapshot = await getDocs(tasksRef);
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Task[];
}

export async function updateTask(homeId: string, taskId: string, updates: Partial<Task>): Promise<void> {
    const taskRef = doc(db, 'homes', homeId, 'tasks', taskId);
    await updateDoc(taskRef, updates);
}

export async function deleteTask(homeId: string, taskId: string): Promise<void> {
    const taskRef = doc(db, 'homes', homeId, 'tasks', taskId);
    await deleteDoc(taskRef);
}

export function subscribeToTasks(homeId: string, callback: (tasks: Task[]) => void): Unsubscribe {
    const tasksRef = collection(db, 'homes', homeId, 'tasks');
    return onSnapshot(tasksRef, (snapshot) => {
        const tasks = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as Task[];
        callback(tasks);
    });
}

// ==================== CATEGORIES ====================

import type { Category } from '../types';

export async function saveCategory(homeId: string, category: Category): Promise<void> {
    const categoryRef = doc(db, 'homes', homeId, 'categories', category.id);
    await setDoc(categoryRef, category);
}

export async function saveCategories(homeId: string, categories: Category[]): Promise<void> {
    for (const category of categories) {
        await saveCategory(homeId, category);
    }
}

export async function getCategories(homeId: string): Promise<Category[]> {
    const categoriesRef = collection(db, 'homes', homeId, 'categories');
    const snapshot = await getDocs(categoriesRef);
    return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
    })) as Category[];
}

export async function updateCategory(homeId: string, categoryId: string, updates: Partial<Category>): Promise<void> {
    const categoryRef = doc(db, 'homes', homeId, 'categories', categoryId);
    await updateDoc(categoryRef, updates);
}

export async function deleteCategory(homeId: string, categoryId: string): Promise<void> {
    const categoryRef = doc(db, 'homes', homeId, 'categories', categoryId);
    await deleteDoc(categoryRef);
}

export function subscribeToCategories(homeId: string, callback: (categories: Category[]) => void): Unsubscribe {
    const categoriesRef = collection(db, 'homes', homeId, 'categories');
    return onSnapshot(categoriesRef, (snapshot) => {
        const categories = snapshot.docs.map((doc) => ({
            id: doc.id,
            ...doc.data(),
        })) as Category[];
        callback(categories);
    });
}

// ==================== USERS ====================

export async function saveUserProfile(userId: string, data: { email: string; displayName: string; homeId?: string }): Promise<void> {
    const userRef = doc(db, 'users', userId);
    await setDoc(userRef, {
        ...data,
        updatedAt: serverTimestamp(),
    }, { merge: true });
}

export async function getUserProfile(userId: string): Promise<{ homeId?: string } | null> {
    const userRef = doc(db, 'users', userId);
    const docSnap = await getDoc(userRef);
    if (!docSnap.exists()) return null;
    return docSnap.data() as { homeId?: string };
}

// ==================== HELPERS ====================

export function generateHomeCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // Exclude confusing chars
    let code = '';
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}
