'use client';

const ADS = [
    { id: 1, name: "Header Banner", location: "Top of Home", status: "Active", impressions: "12,400", revenue: "$450" },
    { id: 2, name: "Sidebar Square", location: "Blog Sidebar", status: "Active", impressions: "8,200", revenue: "$210" },
    { id: 3, name: "Inline Article", location: "After 2nd Paragraph", status: "Paused", impressions: "0", revenue: "$0" },
];

export default function AdminAdsPage() {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold dark:text-white">Manage Ads</h1>
                <button className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded-lg text-sm font-medium hover:opacity-90">
                    New Placement
                </button>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">Ad Name</th>
                            <th className="px-6 py-4">Location</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Impressions</th>
                            <th className="px-6 py-4">Revenue</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {ADS.map((ad) => (
                            <tr key={ad.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                <td className="px-6 py-4 font-medium dark:text-white">{ad.name}</td>
                                <td className="px-6 py-4 text-zinc-500">{ad.location}</td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${ad.status === 'Active'
                                            ? 'bg-green-100 text-green-700'
                                            : 'bg-zinc-100 text-zinc-500'
                                        }`}>
                                        {ad.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400">{ad.impressions}</td>
                                <td className="px-6 py-4 font-medium text-green-600">{ad.revenue}</td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-blue-600 hover:text-blue-800 font-medium">Edit</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
