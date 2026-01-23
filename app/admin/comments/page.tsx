'use client';

const COMMENTS = [
    { id: 1, user: "Mike Ross", content: "Great article on server components!", post: "Understanding Server Components", date: "2 hours ago" },
    { id: 2, user: "Sarah Chen", content: "I agree, this is the future.", post: "Understanding Server Components", date: "3 hours ago" },
    { id: 3, user: "Spam Bot", content: "Buy cheap crypto now!!!", post: "Designing for Dark Mode", date: "5 hours ago" },
];

export default function AdminCommentsPage() {
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold dark:text-white">Manage Comments</h1>
            </div>

            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden">
                <table className="w-full text-left text-sm">
                    <thead className="bg-zinc-50 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800 text-zinc-500 font-medium">
                        <tr>
                            <th className="px-6 py-4">User</th>
                            <th className="px-6 py-4">Comment</th>
                            <th className="px-6 py-4">Post</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-100 dark:divide-zinc-800">
                        {COMMENTS.map((comment) => (
                            <tr key={comment.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors">
                                <td className="px-6 py-4 font-medium dark:text-white">{comment.user}</td>
                                <td className="px-6 py-4 text-zinc-600 dark:text-zinc-400 max-w-xs truncate">{comment.content}</td>
                                <td className="px-6 py-4 text-blue-600 hover:underline cursor-pointer text-xs">{comment.post}</td>
                                <td className="px-6 py-4 text-zinc-500">{comment.date}</td>
                                <td className="px-6 py-4 text-right space-x-2">
                                    <button className="text-green-600 hover:text-green-800 text-xs uppercase font-bold">Approve</button>
                                    <button className="text-red-600 hover:text-red-800 text-xs uppercase font-bold">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
