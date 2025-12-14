import { Outlet } from 'react-router-dom';
import BottomNav from './BottomNav';
import Header from './Header';
import PointsPopup from './PointsPopup';
import { useTaskStore } from '../stores/taskStore';

export default function Layout() {
    const pointsAnimations = useTaskStore((state) => state.pointsAnimations);

    return (
        <div className="min-h-screen min-h-dvh bg-[var(--bg-secondary)] flex flex-col">
            <Header />

            <main className="flex-1 overflow-y-auto pb-24 scroll-touch">
                <Outlet />
            </main>

            <BottomNav />

            {/* Points animations overlay */}
            {pointsAnimations.map((anim) => (
                <PointsPopup
                    key={anim.id}
                    points={anim.points}
                    x={anim.x}
                    y={anim.y}
                    color={anim.color}
                />
            ))}
        </div>
    );
}
