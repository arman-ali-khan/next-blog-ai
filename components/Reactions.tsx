
'use client';

import { useState } from 'react';

export default function Reactions() {
    const [likes, setLikes] = useState(42);
    const [unicorns, setUnicorns] = useState(12);
    const [bookmarks, setBookmarks] = useState(15);

    const [hasLiked, setHasLiked] = useState(false);
    const [hasUnicorned, setHasUnicorned] = useState(false);
    const [hasBookmarked, setHasBookmarked] = useState(false);

    const toggleLike = () => {
        if (hasLiked) {
            setLikes(likes - 1);
            setHasLiked(false);
        } else {
            setLikes(likes + 1);
            setHasLiked(true);
        }
    };

    const toggleUnicorn = () => {
        if (hasUnicorned) {
            setUnicorns(unicorns - 1);
            setHasUnicorned(false);
        } else {
            setUnicorns(unicorns + 1);
            setHasUnicorned(true);
        }
    };

    const toggleBookmark = () => {
        if (hasBookmarked) {
            setBookmarks(bookmarks - 1);
            setHasBookmarked(false);
        } else {
            setBookmarks(bookmarks + 1);
            setHasBookmarked(true);
        }
    };

    return (
        <div className="flex flex-row md:flex-col gap-6 items-center md:items-stretch py-4 md:py-8 sticky top-20">
            <button
                onClick={toggleLike}
                className="group flex flex-col items-center gap-1"
            >
                <div className={`p-2 rounded-full transition-colors ${hasLiked
                        ? 'bg-rose-100 dark:bg-rose-900/30 ring-2 ring-rose-500'
                        : 'hover:bg-rose-50 dark:hover:bg-rose-900/20'
                    }`}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill={hasLiked ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${hasLiked ? 'text-rose-600' : 'text-zinc-500 group-hover:text-rose-600'}`}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z" />
                    </svg>
                </div>
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-rose-600">{likes}</span>
            </button>

            <button
                onClick={toggleUnicorn}
                className="group flex flex-col items-center gap-1"
            >
                <div className={`p-2 rounded-full transition-colors ${hasUnicorned
                        ? 'bg-purple-100 dark:bg-purple-900/30 ring-2 ring-purple-500'
                        : 'hover:bg-purple-50 dark:hover:bg-purple-900/20'
                    }`}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill={hasUnicorned ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${hasUnicorned ? 'text-purple-600' : 'text-zinc-500 group-hover:text-purple-600'}`}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                    </svg>
                </div>
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-purple-600">{unicorns}</span>
            </button>

            <button
                onClick={toggleBookmark}
                className="group flex flex-col items-center gap-1"
            >
                <div className={`p-2 rounded-full transition-colors ${hasBookmarked
                        ? 'bg-blue-100 dark:bg-blue-900/30 ring-2 ring-blue-500'
                        : 'hover:bg-blue-50 dark:hover:bg-blue-900/20'
                    }`}>
                    <svg xmlns="http://www.w3.org/2000/svg" fill={hasBookmarked ? "currentColor" : "none"} viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={`w-6 h-6 ${hasBookmarked ? 'text-blue-600' : 'text-zinc-500 group-hover:text-blue-600'}`}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z" />
                    </svg>
                </div>
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-blue-600">{bookmarks}</span>
            </button>
        </div>
    );
}
