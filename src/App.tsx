import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useAuthStore } from './stores/authStore';
import { useHomeStore } from './stores/homeStore';
import { useTaskStore } from './stores/taskStore';
import { useCategoryStore } from './stores/categoryStore';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import TasksPage from './pages/TasksPage';
import StatsPage from './pages/StatsPage';
import ProfilePage from './pages/ProfilePage';
import LoginPage from './pages/LoginPage';
import OnboardingPage from './pages/OnboardingPage';
import * as firestoreService from './lib/firestoreService';

// Enable demo mode to skip authentication (for development/testing)
const DEMO_MODE = false;

function App() {
  const { user, initialized, initialize } = useAuthStore();
  const currentHome = useHomeStore((state) => state.currentHome);
  const setHome = useHomeStore((state) => state.setHome);
  const loadHomeData = useHomeStore((state) => state.loadHomeData);
  const loadTaskLogs = useTaskStore((state) => state.loadTaskLogs);
  const members = useHomeStore((state) => state.members);
  const [demoReady, setDemoReady] = useState(false);
  const [loadingHome, setLoadingHome] = useState(true);

  // Initialize auth listener
  useEffect(() => {
    if (DEMO_MODE) {
      // In demo mode, skip auth initialization
      setDemoReady(true);
      return;
    }
    const unsubscribe = initialize();
    return () => unsubscribe();
  }, [initialize]);

  // Load user's home from Firestore when authenticated
  useEffect(() => {
    async function loadUserHome() {
      if (!user) {
        setLoadingHome(false);
        return;
      }

      try {
        // Check if user has a stored homeId
        const userProfile = await firestoreService.getUserProfile(user.id);
        if (userProfile?.homeId) {
          const home = await firestoreService.getHome(userProfile.homeId);
          if (home) {
            setHome({
              id: home.id,
              name: home.name,
              code: home.code,
              adminId: home.adminId,
              createdAt: home.createdAt,
            });
          }
        }
      } catch (error) {
        console.error('Error loading user home:', error);
      } finally {
        setLoadingHome(false);
      }
    }

    if (initialized && !DEMO_MODE) {
      loadUserHome();
    }
  }, [user, initialized, setHome]);

  // Subscribe to Firestore data when home is available
  useEffect(() => {
    if (currentHome?.id) {
      // Initialize default data if needed
      useTaskStore.getState().initializeTasks(currentHome.id);
      useCategoryStore.getState().initializeCategories(currentHome.id);

      // Subscribe to real-time updates
      loadHomeData(currentHome.id);
      loadTaskLogs(currentHome.id);
      useTaskStore.getState().loadTasks(currentHome.id);
      useCategoryStore.getState().loadCategories(currentHome.id);
    }

    return () => {
      useHomeStore.getState().cleanup();
      useTaskStore.getState().cleanup();
      useCategoryStore.getState().cleanup();
    };
  }, [currentHome?.id, loadHomeData, loadTaskLogs]);

  // Initialize dark mode from localStorage
  useEffect(() => {
    const theme = localStorage.getItem('theme');
    if (theme === 'dark' || (!theme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Show loading while initializing
  if (!DEMO_MODE && (!initialized || loadingHome)) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-secondary)]">
        <div className="text-center">
          <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center mx-auto mb-4 animate-pulse">
            <span className="text-3xl">🏠</span>
          </div>
          <p className="text-[var(--text-secondary)]">Cargando...</p>
        </div>
      </div>
    );
  }

  // Not authenticated -> Login (skip in demo mode)
  if (!DEMO_MODE && !user) {
    return <LoginPage />;
  }

  // Authenticated but no home -> Onboarding
  if (!currentHome) {
    return <OnboardingPage />;
  }

  // Has home but user is not a member -> Complete profile in Onboarding
  const userIsMember = members.some((m) => m.odId === user?.id);
  if (!userIsMember) {
    return <OnboardingPage initialStep="profile" />;
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="tasks" element={<TasksPage />} />
          <Route path="stats" element={<StatsPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

