export default function AdminDashboard() {
    return (
        <div className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { label: 'Total Posts', value: '1,248', trend: '+12%', color: 'bg-blue-500' },
                    { label: 'Total Users', value: '8,540', trend: '+24%', color: 'bg-green-500' },
                    { label: 'Total Comments', value: '3,842', trend: '+8%', color: 'bg-orange-500' },
                    { label: 'Ad Revenue', value: '$12,450', trend: '+18%', color: 'bg-purple-500' },
                ].map((stat) => (
                    <div key={stat.label} className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                        <div className="flex items-center justify-between mb-4">
                            <span className="text-sm text-zinc-500 font-medium">{stat.label}</span>
                            <span className={`text-xs font-bold px-2 py-1 rounded-full bg-green-100 text-green-700`}>{stat.trend}</span>
                        </div>
                        <div className="text-3xl font-bold dark:text-white">{stat.value}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Traffic Chart Simulation */}
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                    <h3 className="font-bold mb-6 dark:text-white">Traffic Overview</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[40, 65, 45, 80, 55, 90, 70, 85, 60, 75, 50, 95].map((h, i) => (
                            <div key={i} className="w-full bg-zinc-100 dark:bg-zinc-800 rounded-t-lg relative group overflow-hidden">
                                <div
                                    className="absolute bottom-0 left-0 w-full bg-black dark:bg-white transition-all duration-500"
                                    style={{ height: `${h}%` }}
                                ></div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-zinc-500">
                        <span>Jan</span>
                        <span>Feb</span>
                        <span>Mar</span>
                        <span>Apr</span>
                        <span>May</span>
                        <span>Jun</span>
                        <span>Jul</span>
                        <span>Aug</span>
                        <span>Sep</span>
                        <span>Oct</span>
                        <span>Nov</span>
                        <span>Dec</span>
                    </div>
                </div>

                {/* Recent Activity */}
                <div className="bg-white dark:bg-zinc-900 p-6 rounded-xl border border-zinc-200 dark:border-zinc-800 shadow-sm">
                    <h3 className="font-bold mb-6 dark:text-white">Recent Activity</h3>
                    <div className="space-y-6">
                        {[
                            { user: 'Sarah Chen', action: 'published a new post', target: 'The Future of Web', time: '2 hours ago' },
                            { user: 'Mike Ross', action: 'commented on', target: 'Server Components', time: '4 hours ago' },
                            { user: 'New User', action: 'registered account', target: 'John Doe', time: '5 hours ago' },
                            { user: 'System', action: 'generated daily report', target: 'Analytics', time: '12 hours ago' },
                            { user: 'Jessica Wu', action: 'updated profile', target: 'Avatar', time: '1 day ago' },
                        ].map((activity, i) => (
                            <div key={i} className="flex items-start gap-4">
                                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0"></div>
                                <div>
                                    <p className="text-sm dark:text-zinc-300">
                                        <span className="font-semibold text-black dark:text-white">{activity.user}</span> {activity.action} <span className="font-medium">{activity.target}</span>
                                    </p>
                                    <p className="text-xs text-zinc-500 mt-1">{activity.time}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
