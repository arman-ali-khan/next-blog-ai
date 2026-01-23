'use client';

import { useState } from 'react';

export default function AdminSettingsPage() {
    const [activeTab, setActiveTab] = useState('general');

    return (
        <div className="max-w-4xl">
            <h1 className="text-2xl font-bold dark:text-white mb-6">Settings</h1>

            <div className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden min-h-[500px]">
                <div className="border-b border-zinc-200 dark:border-zinc-800">
                    <nav className="flex px-4" aria-label="Tabs">
                        {['general', 'seo', 'blog', 'users'].map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                className={`px-4 py-4 text-sm font-medium border-b-2 capitalize transition-colors ${activeTab === tab
                                        ? 'border-black text-black dark:border-white dark:text-white'
                                        : 'border-transparent text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200'
                                    }`}
                            >
                                {tab}
                            </button>
                        ))}
                    </nav>
                </div>

                <div className="p-8">
                    {/* General Settings */}
                    {activeTab === 'general' && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Site Name</label>
                                <input type="text" defaultValue="Newspaper App" className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Site Description</label>
                                <textarea rows={3} defaultValue="The best place for news and blogs." className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Logo URL</label>
                                <input type="text" defaultValue="/logo.png" className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent" />
                            </div>
                        </div>
                    )}

                    {/* SEO Settings */}
                    {activeTab === 'seo' && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Global Meta Title</label>
                                <input type="text" defaultValue="Newspaper - Daily News" className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent" />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Global Keywords</label>
                                <input type="text" defaultValue="news, blog, tech, react" className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent" />
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="indexing" defaultChecked className="rounded border-zinc-300" />
                                <label htmlFor="indexing" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Allow search engines to index this site</label>
                            </div>
                        </div>
                    )}

                    {/* Blog Settings */}
                    {activeTab === 'blog' && (
                        <div className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Posts per page</label>
                                <input type="number" defaultValue="10" className="w-32 px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent" />
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="comments" defaultChecked className="rounded border-zinc-300" />
                                <label htmlFor="comments" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Enable Comments</label>
                            </div>
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="auto-approve" className="rounded border-zinc-300" />
                                <label htmlFor="auto-approve" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Auto-approve Comments</label>
                            </div>
                        </div>
                    )}

                    {/* Users Settings */}
                    {activeTab === 'users' && (
                        <div className="space-y-6">
                            <div className="flex items-center gap-2">
                                <input type="checkbox" id="registration" defaultChecked className="rounded border-zinc-300" />
                                <label htmlFor="registration" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Allow new user registration</label>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Default User Role</label>
                                <select className="w-full px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg bg-transparent">
                                    <option>User</option>
                                    <option>Author</option>
                                    <option>Editor</option>
                                </select>
                            </div>
                        </div>
                    )}

                    <div className="pt-8 mt-8 border-t border-zinc-100 dark:border-zinc-800 text-right">
                        <button className="px-6 py-2 bg-black text-white dark:bg-white dark:text-black rounded-lg text-sm font-medium hover:opacity-90">
                            Save Changes
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
