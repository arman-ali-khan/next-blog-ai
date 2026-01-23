
import Link from 'next/link';

interface Notification {
    id: number;
    type: 'like' | 'comment' | 'follow' | 'unicorn';
    actor: {
        name: string;
        avatar: string;
    };
    post?: {
        title: string;
        id: number;
    };
    content?: string;
    date: string;
    read: boolean;
}

const NOTIFICATIONS: Notification[] = [
    {
        id: 1,
        type: 'like',
        actor: {
            name: "Sarah Chen",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200",
        },
        post: {
            title: "My Journey into Web Development",
            id: 101,
        },
        date: "2 hours ago",
        read: false,
    },
    {
        id: 2,
        type: 'comment',
        actor: {
            name: "Mike Ross",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
        },
        post: {
            title: "Why I Love Next.js",
            id: 102,
        },
        content: "Great article! I totally agree with the part about routing.",
        date: "5 hours ago",
        read: true,
    },
    {
        id: 3,
        type: 'follow',
        actor: {
            name: "Jessica Wu",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
        },
        date: "1 day ago",
        read: true,
    }
];

export default function NotificationsPage() {
    return (
        <div className="max-w-3xl mx-auto px-6 py-12">
            <div className="flex items-center justify-between mb-8">
                <h1 className="text-2xl font-bold">Notifications</h1>
                <button className="text-sm font-medium text-zinc-500 hover:text-black dark:hover:text-white transition-colors">
                    Mark all as read
                </button>
            </div>

            <div className="space-y-4">
                {NOTIFICATIONS.map((item) => (
                    <div
                        key={item.id}
                        className={`p-4 rounded-xl border flex gap-4 transition-colors ${item.read
                                ? 'bg-white border-zinc-100 dark:bg-transparent dark:border-zinc-800'
                                : 'bg-white border-zinc-200 shadow-sm dark:bg-zinc-900/50 dark:border-zinc-700'
                            }`}
                    >
                        {/* Icon based on type */}
                        <div className="flex-shrink-0 mt-1">
                            {item.type === 'like' && (
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-rose-100 text-rose-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path d="M9.653 16.915l-.005-.003-.019-.01a20.759 20.759 0 01-1.16-1.1c-2.363-2.19-3.79-3.797-3.79-5.32 0-1.42 1.05-2.58 2.502-2.392.651.082 1.25.467 1.637.994.4-.538 1.002-.916 1.637-1.002 1.455-.188 2.5 1.127 2.5 2.548 0 1.517-1.393 3.096-3.722 5.068-.52.42-1.076.81-1.666 1.155z" />
                                    </svg>
                                </span>
                            )}
                            {item.type === 'comment' && (
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-blue-100 text-blue-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path fillRule="evenodd" d="M10 2c-2.236 0-4.43.18-6.57.524C1.993 2.755 1 4.014 1 5.426v5.148c0 1.413.993 2.67 2.43 2.902.848.137 1.705.248 2.57.331v3.443a.75.75 0 001.28.53l3.58-3.579a.78.78 0 01.527-.224 41.202 41.202 0 003.444-.15c1.436-.231 2.429-1.49 2.429-2.902V5.426c0-1.413-.993-2.67-2.43-2.902A41.289 41.289 0 0110 2zm0 7a1 1 0 100 2 1 1 0 000-2zM8 8a1 1 0 11-2 0 1 1 0 012 0zm5 1a1 1 0 100-2 1 1 0 000 2z" clipRule="evenodd" />
                                    </svg>
                                </span>
                            )}
                            {item.type === 'follow' && (
                                <span className="flex items-center justify-center w-8 h-8 rounded-full bg-emerald-100 text-emerald-500">
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path d="M7 8a3 3 0 100-6 3 3 0 000 6zM14.5 9a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM1.615 16.428a1.224 1.224 0 01-.569-1.175 6.002 6.002 0 0111.908 0c.058.467-.172.92-.57 1.174A9.953 9.953 0 017 18a9.953 9.953 0 01-5.385-1.572zM14.5 16h-.106c.07-.297.088-.611.048-.933a7.47 7.47 0 00-1.588-3.755 4.502 4.502 0 015.874 2.636.818.818 0 01-.36.98A7.465 7.465 0 0114.5 16z" />
                                    </svg>
                                </span>
                            )}
                        </div>

                        <div className="flex-1">
                            <div className="text-sm">
                                <span className="font-bold text-zinc-900 dark:text-zinc-100">{item.actor.name}</span>
                                <span className="text-zinc-600 dark:text-zinc-400">
                                    {item.type === 'like' && ' liked your post '}
                                    {item.type === 'comment' && ' commented on '}
                                    {item.type === 'follow' && ' started following you'}
                                </span>
                                {item.post && (
                                    <Link href={`/blog/${item.post.id}`} className="font-medium text-zinc-900 dark:text-zinc-100 hover:underline">
                                        {item.post.title}
                                    </Link>
                                )}
                            </div>

                            {item.content && (
                                <div className="mt-2 p-3 bg-zinc-50 dark:bg-zinc-800 rounded-lg text-sm text-zinc-600 dark:text-zinc-300 italic border border-zinc-100 dark:border-zinc-700">
                                    "{item.content}"
                                </div>
                            )}

                            <p className="mt-2 text-xs text-zinc-400">{item.date}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
