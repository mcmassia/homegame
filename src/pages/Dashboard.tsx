import UserStatus from '../components/UserStatus';
import Leaderboard from '../components/Leaderboard';
import TaskGrid from '../components/TaskGrid';
import CategoryTaskPicker from '../components/CategoryTaskPicker';
import HistoryLog from '../components/HistoryLog';

export default function Dashboard() {
    return (
        <div className="p-4 space-y-4 max-w-lg mx-auto">
            {/* User Status - Shows current user with last task */}
            <UserStatus />

            {/* Quick Task Registration Grid */}
            <TaskGrid />

            {/* All Tasks by Category */}
            <CategoryTaskPicker />

            {/* Leaderboard */}
            <Leaderboard />

            {/* Recent Activity */}
            <HistoryLog limit={5} />
        </div>
    );
}

