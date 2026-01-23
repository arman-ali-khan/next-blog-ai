'use client';

const USERS = [
    { id: 1, name: "Sarah Chen", email: "sarah@example.com", role: "Editor", status: "Active", joined: "Jan 10, 2025" },
    { id: 2, name: "Mike Ross", email: "mike@example.com", role: "User", status: "Active", joined: "Dec 12, 2024" },
    { id: 3, name: "Jessica Wu", email: "jessica@example.com", role: "Contributor", status: "Active", joined: "Nov 05, 2024" },
    { id: 4, name: "John Doe", email: "john@banned.com", role: "User", status: "Banned", joined: "Oct 20, 2024" },
];

export default function AdminUsersPage() {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold dark:text-white">Manage Users</h1>
                <div className="flex gap-2">
                    <input
                        type="text"
                        placeholder="Search users..."
                        className="px-4 py-2 border border-zinc-200 dark:border-zinc-800 rounded-lg text-sm bg-white dark:bg-zinc-900 focus:outline-none focus:ring-2 focus:ring-black"
                    />
                </div>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Name</th>
                            <th className="px-6 py-4">Email</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Joined</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {USERS.map((user) => (
                            <tr key={user.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                <td className="px-6 py-4 font-medium dark:text-white">{user.name}</td>
                                <td className="px-6 py-4 text-zinc-500">{user.email}</td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-xs border border-zinc-200 dark:border-zinc-700">
                                        {user.role}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${user.status === 'Active'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-red-100 text-red-700'
                                        }`}>
                                        {user.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-zinc-500">{user.joined}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-zinc-600 hover:text-black dark:text-zinc-400 dark:hover:text-white">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
