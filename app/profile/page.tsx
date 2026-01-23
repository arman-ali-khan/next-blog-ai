'use client';

import { useState } from 'react';
import Link from 'next/link';
import BlogCard from '@/components/BlogCard';

// Reuse mock data structure but filter for "my" posts
const MY_POSTS = [
    {
        id: 101,
        title: "My Journey into Web Development",
        excerpt: "Reflecting on the past 5 years of coding, learning, and building. Here are the key lessons I've learned along the way.",
        date: "Jan 25, 2026",
        readTime: "8 min read",
        category: "Career",
        image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=2070",
        author: {
            name: "Arman (You)",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
        },
        views: 450,
        comments: 12,
    },
    {
        id: 102,
        title: "Why I Love Next.js",
        excerpt: "A breakdown of the features that make Next.js my go-to framework for React applications.",
        date: "Jan 20, 2026",
        readTime: "6 min read",
        category: "Next.js",
        image: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?auto=format&fit=crop&q=80&w=2100",
        author: {
            name: "Arman (You)",
            avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
        },
        views: 320,
        comments: 8,
    }
];

type Experience = {
    id: string;
    company: string;
    role: string;
    date: string;
    description: string;
};

type Education = {
    id: string;
    school: string;
    degree: string;
    date: string;
};

export default function ProfilePage() {
    const [activeTab, setActiveTab] = useState<'posts' | 'settings'>('posts');

    // Expanded User State
    const [user, setUser] = useState({
        name: "Arman",
        title: "Senior Software Engineer",
        subtitle: "Building accessible and performant web experiences",
        email: "arman@example.com",
        avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200",
        bio: "Full-stack developer who loves building clean and efficient user interfaces. Passionate about React, Next.js, and modern CSS.",
        location: "Dhaka, Bangladesh",
        address: "123 Tech Avenue, Silicon City, Dhaka 1200",
        skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
        experience: [
            {
                id: '1',
                company: "Tech Corp",
                role: "Senior Frontend Developer",
                date: "2023 - Present",
                description: "Leading the frontend team in rebuilding the core product dashboard."
            },
            {
                id: '2',
                company: "Startup Inc",
                role: "Full Stack Developer",
                date: "2021 - 2023",
                description: "Built and shipped 3 major features used by over 10k users."
            }
        ] as Experience[],
        education: [
            {
                id: '1',
                school: "University of Technology",
                degree: "B.Sc. in Computer Science",
                date: "2017 - 2021"
            }
        ] as Education[]
    });

    // Temp state for new items
    const [newSkill, setNewSkill] = useState("");

    const handleSaveSettings = (e: React.FormEvent) => {
        e.preventDefault();
        alert("Settings saved successfully!");
    };

    // Skills Handlers
    const addSkill = () => {
        if (newSkill.trim() && !user.skills.includes(newSkill.trim())) {
            setUser({ ...user, skills: [...user.skills, newSkill.trim()] });
            setNewSkill("");
        }
    };

    const removeSkill = (skillToRemove: string) => {
        setUser({ ...user, skills: user.skills.filter(s => s !== skillToRemove) });
    };

    // Experience Handlers
    const addExperience = () => {
        const newExp: Experience = {
            id: Date.now().toString(),
            company: "New Company",
            role: "Role",
            date: "Year - Year",
            description: "Description of your role..."
        };
        setUser({ ...user, experience: [newExp, ...user.experience] });
    };

    const updateExperience = (id: string, field: keyof Experience, value: string) => {
        setUser({
            ...user,
            experience: user.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
        });
    };

    const removeExperience = (id: string) => {
        setUser({ ...user, experience: user.experience.filter(exp => exp.id !== id) });
    };

    // Education Handlers
    const addEducation = () => {
        const newEdu: Education = {
            id: Date.now().toString(),
            school: "University / School",
            degree: "Degree / Certificate",
            date: "Year - Year"
        };
        setUser({ ...user, education: [newEdu, ...user.education] });
    };

    const updateEducation = (id: string, field: keyof Education, value: string) => {
        setUser({
            ...user,
            education: user.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
        });
    };

    const removeEducation = (id: string) => {
        setUser({ ...user, education: user.education.filter(edu => edu.id !== id) });
    };

    return (
        <div className="max-w-5xl mx-auto px-6 py-12">
            {/* Profile Header */}
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-12">
                <div className="relative group">
                    <div className="w-32 h-32 rounded-full overflow-hidden ring-4 ring-zinc-100 dark:ring-zinc-800 relative bg-zinc-100">
                        <img
                            src={user.avatar}
                            alt="Profile"
                            className="w-full h-full object-cover"
                        />
                    </div>
                    {/* Simple overlay to indicate editability (though logic is in settings tab) */}
                    {activeTab === 'settings' && (
                        <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                            <span className="text-white text-xs font-medium">Change in Settings</span>
                        </div>
                    )}
                </div>
                <div className="flex-1 text-center md:text-left space-y-2">
                    <div>
                        <h1 className="text-3xl font-bold text-black dark:text-white">{user.name}</h1>
                        {user.title && <p className="text-lg text-zinc-800 dark:text-zinc-200 font-medium">{user.title}</p>}
                        {user.subtitle && <p className="text-sm text-zinc-500 font-medium">{user.subtitle}</p>}
                    </div>

                    <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl text-sm leading-relaxed">{user.bio}</p>

                    <div className="flex flex-wrap gap-4 justify-center md:justify-start text-xs text-zinc-500 pt-2">
                        <span className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h5.25a.75.75 0 00.75-.75v-5.25z" />
                            </svg>
                            Joined Jan 2026
                        </span>
                        {user.location && (
                            <span className="flex items-center gap-1">
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5">
                                    <path fillRule="evenodd" d="M9.69 18.933l.003.001C9.89 19.02 10 19 10 19s.11.02.308-.066l.002-.001.006-.003.018-.008a5.741 5.741 0 00.281-.14c.186-.096.446-.24.757-.433.62-.384 1.445-.966 2.274-1.765C15.302 14.988 17 12.493 17 9A7 7 0 103 9c0 3.492 1.698 5.988 3.355 7.584a13.731 13.731 0 002.273 1.765 11.842 11.842 0 00.976.544l.062.029.006.003.002.001.003.001a.75.75 0 01-.01-.003zM10 11.25a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5z" clipRule="evenodd" />
                                </svg>
                                {user.location}
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 border border-zinc-300 dark:border-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                        Share <span className="hidden sm:inline">Profile</span>
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded-lg text-sm font-medium hover:opacity-90 transition-opacity">
                        Edit <span className="hidden sm:inline">Profile</span>
                    </button>
                </div>
            </div>

            {/* Tabs */}
            <div className="border-b border-zinc-200 dark:border-zinc-800 mb-8 overflow-x-auto">
                <div className="flex gap-8 min-w-max">
                    <button
                        onClick={() => setActiveTab('posts')}
                        className={`pb-4 text-sm font-medium transition-colors relative ${activeTab === 'posts'
                            ? 'text-black dark:text-white'
                            : 'text-zinc-500 hover:text-black dark:hover:text-white'
                            }`}
                    >
                        My Blogs
                        {activeTab === 'posts' && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black dark:bg-white" />
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('settings')}
                        className={`pb-4 text-sm font-medium transition-colors relative ${activeTab === 'settings'
                            ? 'text-black dark:text-white'
                            : 'text-zinc-500 hover:text-black dark:hover:text-white'
                            }`}
                    >
                        Settings
                        {activeTab === 'settings' && (
                            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black dark:bg-white" />
                        )}
                    </button>
                </div>
            </div>


            {/* Content */}
            {activeTab === 'posts' ? (
                <div className="space-y-12">
                    {/* Published */}
                    <section>
                        <h3 className="text-xl font-bold mb-6">Published</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {MY_POSTS.map((post) => (
                                <div key={post.id} className="relative group">
                                    <BlogCard post={post} />
                                    <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Link href={`/edit/${post.id}`} className="p-2 bg-white text-black rounded-full shadow-md hover:bg-zinc-100" title="Edit">
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                                <path d="M5.433 13.917l1.262-3.155A4 4 0 017.58 9.42l6.92-6.918a2.121 2.121 0 013 3l-6.92 6.918c-.383.383-.84.685-1.343.886l-3.154 1.262a.5.5 0 01-.65-.65z" />
                                                <path d="M3.5 5.75c0-.69.56-1.25 1.25-1.25H10A.75.75 0 0010 3H4.75A2.75 2.75 0 002 5.75v9.5A2.75 2.75 0 004.75 18h9.5A2.75 2.75 0 0017 15.25V10a.75.75 0 00-1.5 0v5.25c0 .69-.56 1.25-1.25 1.25h-9.5c-.69 0-1.25-.56-1.25-1.25v-9.5z" />
                                            </svg>
                                        </Link>
                                    </div>
                                </div>
                            ))}
                            {/* Add New Post Card */}
                            <Link href="/create" className="group flex flex-col items-center justify-center h-full min-h-[380px] rounded-2xl border-2 border-dashed border-zinc-200 hover:border-zinc-400 dark:border-zinc-800 dark:hover:border-zinc-600 bg-zinc-50/50 hover:bg-zinc-50 dark:bg-zinc-900/20 dark:hover:bg-zinc-900/40 transition-all">
                                <div className="p-4 rounded-full bg-zinc-100 dark:bg-zinc-800 group-hover:scale-110 transition-transform mb-4">
                                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-zinc-500">
                                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                                    </svg>
                                </div>
                                <span className="font-medium text-zinc-600 dark:text-zinc-400">Create New Post</span>
                            </Link>
                        </div>
                    </section>

                    {/* Drafts (Mocked) */}
                    <section>
                        <h3 className="text-xl font-bold mb-6">Drafts</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-6 flex flex-col justify-between h-[380px] dark:border-zinc-800 dark:bg-zinc-900/50">
                                <div>
                                    <span className="inline-block px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-semibold rounded mb-4">Draft</span>
                                    <h3 className="text-xl font-bold mb-2">Upcoming Trends in 2027</h3>
                                    <p className="text-zinc-500 text-sm line-clamp-3">Draft content about the future of technology...</p>
                                </div>
                                <div className="flex gap-2">
                                    <Link href="/edit/draft-1" className="flex-1 py-2 text-center bg-black text-white dark:bg-white dark:text-black rounded-lg text-sm font-medium hover:opacity-90">Continue Editing</Link>
                                    <button className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            ) : (
                <div className="max-w-4xl">
                    <form onSubmit={handleSaveSettings} className="space-y-12">

                        {/* 1. Basic Information */}
                        <section className="space-y-6">
                            <h3 className="text-xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-4">Basic Information</h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Profile Image URL</label>
                                    <div className="flex gap-4 items-center">
                                        <div className="w-16 h-16 rounded-full overflow-hidden bg-zinc-100 flex-shrink-0">
                                            <img src={user.avatar} alt="Preview" className="w-full h-full object-cover" />
                                        </div>
                                        <input
                                            type="text"
                                            value={user.avatar}
                                            onChange={(e) => setUser({ ...user, avatar: e.target.value })}
                                            className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none transition-all"
                                            placeholder="https://example.com/image.jpg"
                                        />
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Display Name</label>
                                    <input
                                        type="text"
                                        value={user.name}
                                        onChange={(e) => setUser({ ...user, name: e.target.value })}
                                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Email Address</label>
                                    <input
                                        type="email"
                                        value={user.email}
                                        onChange={(e) => setUser({ ...user, email: e.target.value })}
                                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none transition-all"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Professional Title</label>
                                    <input
                                        type="text"
                                        value={user.title}
                                        onChange={(e) => setUser({ ...user, title: e.target.value })}
                                        placeholder="e.g. Senior Product Designer"
                                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none transition-all"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Subtitle / Tagline</label>
                                    <input
                                        type="text"
                                        value={user.subtitle}
                                        onChange={(e) => setUser({ ...user, subtitle: e.target.value })}
                                        placeholder="e.g. Creating digital experiences for the future"
                                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none transition-all"
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Bio</label>
                                    <textarea
                                        value={user.bio}
                                        onChange={(e) => setUser({ ...user, bio: e.target.value })}
                                        rows={4}
                                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none transition-all resize-none"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Location (Short)</label>
                                    <input
                                        type="text"
                                        value={user.location}
                                        onChange={(e) => setUser({ ...user, location: e.target.value })}
                                        placeholder="Dhaka, Bangladesh"
                                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none transition-all"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-2">Address (Full)</label>
                                    <input
                                        type="text"
                                        value={user.address}
                                        onChange={(e) => setUser({ ...user, address: e.target.value })}
                                        className="w-full px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none transition-all"
                                    />
                                </div>
                            </div>
                        </section>

                        {/* 2. Skills */}
                        <section className="space-y-6">
                            <h3 className="text-xl font-bold border-b border-zinc-200 dark:border-zinc-800 pb-4">Skills</h3>
                            <div>
                                <div className="flex gap-2 mb-4 flex-wrap">
                                    {user.skills.map((skill) => (
                                        <span key={skill} className="px-3 py-1 bg-zinc-100 dark:bg-zinc-800 rounded-full text-sm font-medium flex items-center gap-2">
                                            {skill}
                                            <button
                                                type="button"
                                                onClick={() => removeSkill(skill)}
                                                className="text-zinc-400 hover:text-red-500"
                                            >
                                                &times;
                                            </button>
                                        </span>
                                    ))}
                                </div>
                                <div className="flex gap-2">
                                    <input
                                        type="text"
                                        value={newSkill}
                                        onChange={(e) => setNewSkill(e.target.value)}
                                        onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addSkill())}
                                        placeholder="Add a skill..."
                                        className="flex-1 px-4 py-2 rounded-lg border border-zinc-300 dark:border-zinc-700 bg-transparent focus:ring-2 focus:ring-black dark:focus:ring-white outline-none"
                                    />
                                    <button
                                        type="button"
                                        onClick={addSkill}
                                        className="px-4 py-2 bg-zinc-800 text-white rounded-lg hover:bg-black transition-colors"
                                    >
                                        Add
                                    </button>
                                </div>
                            </div>
                        </section>

                        {/* 3. Experience */}
                        <section className="space-y-6">
                            <div className="flex justify-between items-center border-b border-zinc-200 dark:border-zinc-800 pb-4">
                                <h3 className="text-xl font-bold">Experience</h3>
                                <button type="button" onClick={addExperience} className="text-sm text-blue-600 dark:text-blue-400 hover:underline">+ Add Position</button>
                            </div>

                            <div className="space-y-6">
                                {user.experience.map((exp, index) => (
                                    <div key={exp.id} className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 relative group">
                                        <button
                                            type="button"
                                            onClick={() => removeExperience(exp.id)}
                                            className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                            title="Remove"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                            </svg>
                                        </button>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-semibold uppercase text-zinc-500 mb-1 block">Company</label>
                                                <input
                                                    type="text"
                                                    value={exp.company}
                                                    onChange={(e) => updateExperience(exp.id, 'company', e.target.value)}
                                                    className="w-full p-2 rounded border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold uppercase text-zinc-500 mb-1 block">Role</label>
                                                <input
                                                    type="text"
                                                    value={exp.role}
                                                    onChange={(e) => updateExperience(exp.id, 'role', e.target.value)}
                                                    className="w-full p-2 rounded border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold uppercase text-zinc-500 mb-1 block">Duration</label>
                                                <input
                                                    type="text"
                                                    value={exp.date}
                                                    onChange={(e) => updateExperience(exp.id, 'date', e.target.value)}
                                                    className="w-full p-2 rounded border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm"
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="text-xs font-semibold uppercase text-zinc-500 mb-1 block">Description</label>
                                                <textarea
                                                    value={exp.description}
                                                    onChange={(e) => updateExperience(exp.id, 'description', e.target.value)}
                                                    rows={2}
                                                    className="w-full p-2 rounded border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm resize-none"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {user.experience.length === 0 && <p className="text-sm text-zinc-500 italic">No experience added yet.</p>}
                            </div>
                        </section>

                        {/* 4. Education */}
                        <section className="space-y-6">
                            <div className="flex justify-between items-center border-b border-zinc-200 dark:border-zinc-800 pb-4">
                                <h3 className="text-xl font-bold">Education</h3>
                                <button type="button" onClick={addEducation} className="text-sm text-blue-600 dark:text-blue-400 hover:underline">+ Add Education</button>
                            </div>

                            <div className="space-y-6">
                                {user.education.map((edu, index) => (
                                    <div key={edu.id} className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30 relative group">
                                        <button
                                            type="button"
                                            onClick={() => removeEducation(edu.id)}
                                            className="absolute top-4 right-4 text-zinc-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                                            title="Remove"
                                        >
                                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                                            </svg>
                                        </button>

                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div>
                                                <label className="text-xs font-semibold uppercase text-zinc-500 mb-1 block">School / University</label>
                                                <input
                                                    type="text"
                                                    value={edu.school}
                                                    onChange={(e) => updateEducation(edu.id, 'school', e.target.value)}
                                                    className="w-full p-2 rounded border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold uppercase text-zinc-500 mb-1 block">Degree</label>
                                                <input
                                                    type="text"
                                                    value={edu.degree}
                                                    onChange={(e) => updateEducation(edu.id, 'degree', e.target.value)}
                                                    className="w-full p-2 rounded border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="text-xs font-semibold uppercase text-zinc-500 mb-1 block">Years</label>
                                                <input
                                                    type="text"
                                                    value={edu.date}
                                                    onChange={(e) => updateEducation(edu.id, 'date', e.target.value)}
                                                    className="w-full p-2 rounded border border-zinc-200 dark:border-zinc-700 bg-transparent text-sm"
                                                />
                                            </div>
                                        </div>
                                    </div>
                                ))}
                                {user.education.length === 0 && <p className="text-sm text-zinc-500 italic">No education added yet.</p>}
                            </div>
                        </section>

                        <div className="pt-8 flex justify-end sticky bottom-0 bg-white/80 dark:bg-black/80 backdrop-blur-md p-4 border-t border-zinc-100 dark:border-zinc-800 -mx-6 px-6 -mb-6">
                            <button type="submit" className="px-8 py-3 bg-black text-white dark:bg-white dark:text-black rounded-lg font-medium hover:opacity-90 transition-opacity shadow-lg">
                                Save Changes
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
}
