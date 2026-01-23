'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import BlogCard from '@/components/BlogCard';

// Reuse mock data (ideally this would be shared or fetched)
const MOCK_POSTS = [
    {
        id: 1,
        title: "The Future of Web Development",
        excerpt: "Exploring the latest trends in React, Next.js, and the modern web stack...",
        date: "Jan 24, 2026",
        readTime: "5 min read",
        category: "Development",
        tags: ["React", "Next.js", "Web"],
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=2072",
        author: { name: "Sarah Chen", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=200" },
        views: 1250, comments: 24,
    },
    {
        id: 2,
        title: "Understanding Server Components",
        excerpt: "A deep dive into how React Server Components change the way we build apps...",
        date: "Jan 22, 2026",
        readTime: "7 min read",
        category: "Next.js",
        tags: ["React", "Server Components", "Performance"],
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=2000",
        author: { name: "Mike Ross", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200" },
        views: 980, comments: 18,
    },
    {
        id: 3,
        title: "Designing for Dark Mode",
        excerpt: "Best practices for creating accessible and beautiful dark mode interfaces...",
        date: "Jan 20, 2026",
        readTime: "4 min read",
        category: "Design",
        tags: ["UI/UX", "CSS", "Accessibility"],
        image: "https://images.unsplash.com/photo-1555099962-4199c345e5dd?auto=format&fit=crop&q=80&w=2070",
        author: { name: "Jessica Wu", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200" },
        views: 2100, comments: 45,
    },
    {
        id: 4,
        title: "Mastering TypeScript Generics",
        excerpt: "Unlock the power of reusable code with advanced TypeScript patterns...",
        date: "Jan 18, 2026",
        readTime: "6 min read",
        category: "TypeScript",
        tags: ["TypeScript", "Coding", "Advanced"],
        image: "https://images.unsplash.com/photo-1516116216624-53e697fedbea?auto=format&fit=crop&q=80&w=2128",
        author: { name: "David Kim", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200" },
        views: 850, comments: 12,
    },
    {
        id: 101,
        title: "My Journey into Web Development",
        excerpt: "Reflecting on the past 5 years of coding, learning, and building...",
        date: "Jan 25, 2026",
        readTime: "8 min read",
        category: "Career",
        tags: ["Career", "Personal", "Web"],
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=2070",
        author: { name: "Arman (You)", avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200" },
        views: 450, comments: 12,
    },
];

const CATEGORIES = ["Development", "Next.js", "Design", "TypeScript", "Career", "Productivity"];
const AUTHORS = ["Sarah Chen", "Mike Ross", "Jessica Wu", "David Kim", "Arman (You)", "Emily Davis"];

export default function SearchPage() {
    // Filter States
    const [query, setQuery] = useState('');
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedAuthor, setSelectedAuthor] = useState('');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    // Derived Filter Logic
    const filteredPosts = useMemo(() => {
        return MOCK_POSTS.filter(post => {
            // 1. Text Query
            const matchesQuery = query === '' ||
                post.title.toLowerCase().includes(query.toLowerCase()) ||
                post.excerpt.toLowerCase().includes(query.toLowerCase());

            // 2. Categories
            const matchesCategory = selectedCategories.length === 0 ||
                selectedCategories.includes(post.category);

            // 3. Author
            const matchesAuthor = selectedAuthor === '' ||
                post.author.name === selectedAuthor;

            // 4. Date Range (Mock logic: just checking string comparison for simplicity, normally use Date obj)
            // Real app would parse 'Jan 24, 2026' to Date
            // Skipping strict date logic for mock demo to avoid parsing complex formats manually here
            const matchesDate = true;

            return matchesQuery && matchesCategory && matchesAuthor && matchesDate;
        });
    }, [query, selectedCategories, selectedAuthor, dateFrom, dateTo]);

    const toggleCategory = (cat: string) => {
        setSelectedCategories(prev =>
            prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
        );
    };

    const clearFilters = () => {
        setQuery('');
        setSelectedCategories([]);
        setSelectedAuthor('');
        setDateFrom('');
        setDateTo('');
    };

    return (
        <div className="max-w-7xl mx-auto px-6 py-12">

            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold mb-4">Search</h1>
                <div className="relative">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400">
                        <path fillRule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clipRule="evenodd" />
                    </svg>
                    <input
                        type="text"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search posts, tags, authors..."
                        className="w-full pl-12 pr-4 py-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 shadow-sm focus:ring-2 focus:ring-black dark:focus:ring-white outline-none text-lg transition-all"
                    />
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">

                {/* Filters Sidebar */}
                <div className="w-full lg:w-64 flex-shrink-0 space-y-8">

                    {/* Active Filters Summary */}
                    {(selectedCategories.length > 0 || selectedAuthor) && (
                        <div className="bg-zinc-50 dark:bg-zinc-800/50 p-4 rounded-lg border border-zinc-100 dark:border-zinc-800">
                            <div className="flex justify-between items-center mb-2">
                                <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">Active Filters</h3>
                                <button onClick={clearFilters} className="text-xs text-rose-500 hover:text-rose-600">Clear All</button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {selectedCategories.map(cat => (
                                    <span key={cat} className="text-xs px-2 py-1 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md flex items-center gap-1">
                                        {cat}
                                        <button onClick={() => toggleCategory(cat)}>&times;</button>
                                    </span>
                                ))}
                                {selectedAuthor && (
                                    <span className="text-xs px-2 py-1 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-md flex items-center gap-1">
                                        Author: {selectedAuthor.split(' ')[0]}
                                        <button onClick={() => setSelectedAuthor('')}>&times;</button>
                                    </span>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Categories */}
                    <div>
                        <h3 className="font-bold mb-3 text-sm uppercase tracking-wider text-zinc-500">Categories</h3>
                        <div className="space-y-2">
                            {CATEGORIES.map(cat => (
                                <label key={cat} className="flex items-center gap-2 cursor-pointer group">
                                    <div className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${selectedCategories.includes(cat) ? 'bg-black border-black dark:bg-white dark:border-white' : 'border-zinc-300 dark:border-zinc-600 group-hover:border-zinc-400'}`}>
                                        {selectedCategories.includes(cat) && (
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3 text-white dark:text-black">
                                                <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                            </svg>
                                        )}
                                    </div>
                                    <input
                                        type="checkbox"
                                        className="hidden"
                                        checked={selectedCategories.includes(cat)}
                                        onChange={() => toggleCategory(cat)}
                                    />
                                    <span className={`text-sm ${selectedCategories.includes(cat) ? 'font-medium text-black dark:text-white' : 'text-zinc-600 dark:text-zinc-400'}`}>{cat}</span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Authors */}
                    <div>
                        <h3 className="font-bold mb-3 text-sm uppercase tracking-wider text-zinc-500">Author</h3>
                        <select
                            value={selectedAuthor}
                            onChange={(e) => setSelectedAuthor(e.target.value)}
                            className="w-full px-3 py-2 text-sm rounded-lg border border-zinc-200 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none"
                        >
                            <option value="">All Authors</option>
                            {AUTHORS.map(author => (
                                <option key={author} value={author}>{author}</option>
                            ))}
                        </select>
                    </div>

                    {/* Date Range (Visual Only for now) */}
                    <div>
                        <h3 className="font-bold mb-3 text-sm uppercase tracking-wider text-zinc-500">Date Range</h3>
                        <div className="grid grid-cols-2 gap-2">
                            <input
                                type="date"
                                className="w-full px-2 py-1 text-xs rounded border border-zinc-200 dark:border-zinc-700 bg-transparent"
                                value={dateFrom}
                                onChange={(e) => setDateFrom(e.target.value)}
                            />
                            <input
                                type="date"
                                className="w-full px-2 py-1 text-xs rounded border border-zinc-200 dark:border-zinc-700 bg-transparent"
                                value={dateTo}
                                onChange={(e) => setDateTo(e.target.value)}
                            />
                        </div>
                    </div>

                </div>

                {/* Results Area */}
                <div className="flex-1">
                    <div className="mb-4 text-sm text-zinc-500">
                        Found {filteredPosts.length} result{filteredPosts.length !== 1 ? 's' : ''}
                    </div>

                    {filteredPosts.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredPosts.map(post => (
                                <BlogCard key={post.id} post={post} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-dashed border-zinc-200 dark:border-zinc-800">
                            <div className="text-4xl mb-4">🔍</div>
                            <h3 className="text-lg font-bold text-zinc-900 dark:text-zinc-100 mb-2">No results found</h3>
                            <p className="text-zinc-500 max-w-sm mx-auto">
                                We couldn't find any posts matching your criteria. Try adjusting your filters or search query.
                            </p>
                            <button
                                onClick={clearFilters}
                                className="mt-6 px-4 py-2 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-700 transition-colors"
                            >
                                Clear all filters
                            </button>
                        </div>
                    )}
                </div>

            </div>
        </div>
    );
}
