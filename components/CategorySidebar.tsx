
import Link from 'next/link';

const CATEGORIES = [
    { name: 'All', count: 42, active: true },
    { name: 'Development', count: 18, active: false },
    { name: 'Design', count: 12, active: false },
    { name: 'Productivity', count: 8, active: false },
    { name: 'Tutorials', count: 4, active: false },
];

export default function CategorySidebar() {
    return (
        <aside className="w-full">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900/50">
                <h3 className="mb-4 text-lg font-bold text-zinc-900 dark:text-zinc-100">
                    Categories
                </h3>
                <nav className="space-y-1">
                    {CATEGORIES.map((category) => (
                        <Link
                            key={category.name}
                            href="#"
                            className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors ${category.active
                                    ? 'bg-zinc-100 text-black dark:bg-zinc-800 dark:text-white'
                                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-black dark:text-zinc-400 dark:hover:bg-zinc-800/50 dark:hover:text-white'
                                }`}
                        >
                            <span>{category.name}</span>
                            <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-xs text-zinc-500 dark:bg-zinc-800">
                                {category.count}
                            </span>
                        </Link>
                    ))}
                </nav>
            </div>

            <div className="mt-8 rounded-2xl bg-zinc-900 p-6 text-white dark:bg-zinc-800">
                <h3 className="mb-2 text-lg font-bold">Newsletter</h3>
                <p className="mb-4 text-sm text-zinc-400">
                    Get the latest posts delivered right to your inbox.
                </p>
                <form className="space-y-2">
                    <input
                        type="email"
                        placeholder="your@email.com"
                        className="w-full rounded-lg border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm text-white placeholder-zinc-500 focus:border-white focus:outline-none"
                    />
                    <button
                        type="submit"
                        className="w-full rounded-lg bg-white px-3 py-2 text-sm font-medium text-black hover:bg-zinc-200"
                    >
                        Subscribe
                    </button>
                </form>
            </div>
        </aside>
    );
}
