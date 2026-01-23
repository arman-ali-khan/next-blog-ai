'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { use } from 'react';

// Dynamically import editor to avoid SSR issues
const Editor = dynamic(() => import('@/components/CKEditorWrapper'), { ssr: false });

// Mock Constants (In a real app, these would come from an API)
const ALL_CATEGORIES = [
    { id: '1', name: 'Development' },
    { id: '2', name: 'Design' },
    { id: '3', name: 'Next.js' },
    { id: '4', name: 'Productivity' },
    { id: '5', name: 'Marketing' },
    { id: '6', name: 'Career' },
];

export default function EditPostPage({ params }: { params: Promise<{ id: string }> }) {
    // Unwraps params in Next.js 15+
    const { id } = use(params);

    const router = useRouter();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Metadata State
    const [coverImage, setCoverImage] = useState('');
    const [categories, setCategories] = useState(ALL_CATEGORIES);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [tags, setTags] = useState<string[]>([]);
    const [currentTag, setCurrentTag] = useState('');
    const [status, setStatus] = useState<'draft' | 'published'>('draft');

    // UI State
    const [newCategoryName, setNewCategoryName] = useState('');
    const [showAddCategory, setShowAddCategory] = useState(false);

    useEffect(() => {
        // Simulate fetching existing post data
        setTimeout(() => {
            // Mock fetching data based on ID
            setTitle("My Journey into Web Development");
            setContent("<p>Reflecting on the past 5 years of coding...</p><h2>Key Takeaways</h2><ul><li>Consistency is key</li><li>Learn by building</li></ul>");
            setCoverImage("https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=2070");
            setSelectedCategories(['1', '6']); // Development, Career
            setTags(['coding', 'webdev', 'career']);
            setStatus('published');
            setIsLoading(false);
        }, 800);
    }, [id]);

    const handleSubmit = async (newStatus: 'published' | 'draft') => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        const postData = {
            id,
            title,
            content,
            coverImage,
            categories: selectedCategories,
            tags,
            status: newStatus
        };

        console.log("Updating post:", postData);
        alert(`Post ${newStatus === 'published' ? 'updated' : 'saved as draft'} successfully!`);

        setIsSubmitting(false);
        router.push('/profile');
    };

    const handleDelete = () => {
        if (confirm("Are you sure you want to delete this post? This action cannot be undone.")) {
            console.log("Deleting post:", id);
            alert("Post deleted!");
            router.push('/profile');
        }
    };

    // Category Handlers
    const toggleCategory = (catId: string) => {
        setSelectedCategories(prev =>
            prev.includes(catId)
                ? prev.filter(c => c !== catId)
                : [...prev, catId]
        );
    };

    const addNewCategory = () => {
        if (!newCategoryName.trim()) return;
        const newCat = { id: Date.now().toString(), name: newCategoryName.trim() };
        setCategories([...categories, newCat]);
        setSelectedCategories([...selectedCategories, newCat.id]);
        setNewCategoryName('');
        setShowAddCategory(false);
    };

    // Tag Handlers
    const addTag = (e?: React.KeyboardEvent) => {
        if (e && e.key !== 'Enter') return;
        if (e) e.preventDefault();

        const tag = currentTag.trim();
        if (tag && !tags.includes(tag)) {
            setTags([...tags, tag]);
            setCurrentTag('');
        }
    };

    const removeTag = (tagToRemove: string) => {
        setTags(tags.filter(t => t !== tagToRemove));
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh]">
                <div className="animate-pulse flex flex-col items-center text-zinc-400">
                    <div className="w-8 h-8 border-4 border-zinc-200 border-t-zinc-800 rounded-full animate-spin mb-4"></div>
                    <span className="text-sm font-medium">Loading editor...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="flex flex-col lg:flex-row gap-8">

                {/* LEFT COLUMN - Main Content */}
                <div className="flex-1 space-y-6">
                    <div>
                        <input
                            type="text"
                            placeholder="Add Title"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            className="w-full text-4xl md:text-5xl font-bold bg-transparent border-none placeholder-zinc-300 dark:placeholder-zinc-700 outline-none focus:ring-0 px-0 mb-4"
                        />
                        <div className="flex items-center gap-2 text-sm text-zinc-500 mb-6 font-mono">
                            <span className="bg-zinc-100 dark:bg-zinc-800 px-2 py-0.5 rounded">permalink:</span>
                            <span>/blog/{id}</span>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-zinc-900 rounded-lg shadow-sm">
                        <Editor content={content} onChange={setContent} />
                    </div>
                </div>

                {/* RIGHT COLUMN - Sidebar */}
                <div className="w-full lg:w-80 space-y-6">

                    {/* 1. Publish Panel */}
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 flex justify-between items-center">
                            <h3 className="font-semibold text-sm">Publish</h3>
                            <span className={`text-xs px-2 py-0.5 rounded-full border ${status === 'published' ? 'border-green-200 bg-green-50 text-green-700' : 'border-yellow-200 bg-yellow-50 text-yellow-700'}`}>
                                {status === 'published' ? 'Published' : 'Draft'}
                            </span>
                        </div>
                        <div className="p-4 space-y-4">
                            <div className="flex justify-between items-center text-sm text-zinc-600 dark:text-zinc-400">
                                <span>Visibility:</span>
                                <span className="font-medium text-black dark:text-white">Public</span>
                            </div>
                            <div className="flex justify-between items-center text-sm text-zinc-600 dark:text-zinc-400">
                                <span>Revisions:</span>
                                <span className="font-medium text-black dark:text-white">4</span>
                            </div>

                            <div className="pt-4 flex flex-col gap-3">
                                <button
                                    onClick={() => handleSubmit('draft')}
                                    disabled={isSubmitting}
                                    className="w-full py-2 px-4 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
                                >
                                    Switch to Draft
                                </button>
                                <button
                                    onClick={() => handleSubmit('published')}
                                    disabled={isSubmitting}
                                    className="w-full py-2 px-4 bg-black text-white dark:bg-white dark:text-black rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                                >
                                    {isSubmitting ? 'Updating...' : 'Update'}
                                </button>
                            </div>
                            <button
                                onClick={handleDelete}
                                className="w-full pt-2 text-xs text-red-600 hover:underline text-center"
                            >
                                Move to trash
                            </button>
                        </div>
                    </div>

                    {/* 2. Categories Panel */}
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50">
                            <h3 className="font-semibold text-sm">Categories</h3>
                        </div>
                        <div className="p-4">
                            <div className="max-h-48 overflow-y-auto space-y-2 mb-4 pr-2">
                                {categories.map((cat) => (
                                    <label key={cat.id} className="flex items-center gap-2 text-sm text-zinc-700 dark:text-zinc-300 cursor-pointer select-none">
                                        <input
                                            type="checkbox"
                                            checked={selectedCategories.includes(cat.id)}
                                            onChange={() => toggleCategory(cat.id)}
                                            className="rounded border-zinc-300 dark:border-zinc-700 text-black focus:ring-black dark:focus:ring-white"
                                        />
                                        {cat.name}
                                    </label>
                                ))}
                            </div>

                            {!showAddCategory ? (
                                <button
                                    onClick={() => setShowAddCategory(true)}
                                    className="text-sm text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h5.25a.75.75 0 00.75-.75v-5.25z" />
                                    </svg>
                                    Add New Category
                                </button>
                            ) : (
                                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
                                    <input
                                        type="text"
                                        value={newCategoryName}
                                        onChange={(e) => setNewCategoryName(e.target.value)}
                                        placeholder="Category Name"
                                        className="w-full px-3 py-1.5 text-sm rounded border border-zinc-300 dark:border-zinc-700 bg-transparent"
                                        onKeyDown={(e) => e.key === 'Enter' && addNewCategory()}
                                    />
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={addNewCategory}
                                            className="px-3 py-1 bg-zinc-800 text-white text-xs rounded hover:bg-black"
                                        >
                                            Add
                                        </button>
                                        <button
                                            onClick={() => setShowAddCategory(false)}
                                            className="text-xs text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-300"
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* 3. Tags Panel */}
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50">
                            <h3 className="font-semibold text-sm">Tags</h3>
                        </div>
                        <div className="p-4 space-y-4">
                            <div className="flex gap-2">
                                <input
                                    type="text"
                                    value={currentTag}
                                    onChange={(e) => setCurrentTag(e.target.value)}
                                    onKeyDown={addTag}
                                    placeholder="Add new tag"
                                    className="flex-1 px-3 py-1.5 text-sm rounded border border-zinc-300 dark:border-zinc-700 bg-transparent focus:outline-none focus:border-zinc-400"
                                />
                                <button
                                    onClick={() => addTag()}
                                    className="px-3 py-1.5 bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded text-sm hover:bg-zinc-200 dark:hover:bg-zinc-700"
                                >
                                    Add
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {tags.map(tag => (
                                    <span key={tag} className="inline-flex items-center gap-1 px-2.5 py-1 bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 text-xs rounded-full group">
                                        {tag}
                                        <button onClick={() => removeTag(tag)} className="text-zinc-400 hover:text-red-500">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3 h-3">
                                                <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                                            </svg>
                                        </button>
                                    </span>
                                ))}
                                {tags.length === 0 && <span className="text-xs text-zinc-400 italic">No tags added</span>}
                            </div>
                        </div>
                    </div>

                    {/* 4. Featured Image Panel */}
                    <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-lg overflow-hidden">
                        <div className="p-4 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50">
                            <h3 className="font-semibold text-sm">Featured Image</h3>
                        </div>
                        <div className="p-4">
                            {coverImage ? (
                                <div className="space-y-3">
                                    <div className="relative aspect-video w-full rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100">
                                        <img src={coverImage} alt="Cover" className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex gap-2">
                                        <button
                                            onClick={() => {
                                                const newUrl = prompt("Enter Image URL", coverImage);
                                                if (newUrl) setCoverImage(newUrl);
                                            }}
                                            className="flex-1 py-1 px-2 text-xs bg-zinc-100 dark:bg-zinc-800 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700"
                                        >
                                            Replace
                                        </button>
                                        <button
                                            onClick={() => setCoverImage('')}
                                            className="py-1 px-2 text-xs text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div
                                    onClick={() => {
                                        const url = prompt("Enter Image URL");
                                        if (url) setCoverImage(url);
                                    }}
                                    className="cursor-pointer border-2 border-dashed border-zinc-300 dark:border-zinc-700 rounded-lg p-6 flex flex-col items-center justify-center text-zinc-500 hover:border-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 mb-2">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
                                    </svg>
                                    <span className="text-sm">Set featured image</span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
