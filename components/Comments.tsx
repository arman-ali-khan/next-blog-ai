
'use client';

import { useState } from 'react';

interface Comment {
    id: number;
    author: string;
    date: string;
    content: string;
    replies?: Comment[];
}

const INITIAL_COMMENTS: Comment[] = [
    {
        id: 1,
        author: "Alice Johnson",
        date: "Jan 24, 2026",
        content: "This is a great article! I really learned a lot about the future of web development.",
        replies: [
            {
                id: 2,
                author: "Bob Smith",
                date: "Jan 24, 2026",
                content: "I agree! The section on Server Components was particularly insightful.",
            }
        ]
    },
    {
        id: 3,
        author: "Charlie Brown",
        date: "Jan 23, 2026",
        content: "Could you elaborate more on the trade-offs between different rendering strategies?",
    }
];

export default function Comments() {
    const [comments, setComments] = useState<Comment[]>(INITIAL_COMMENTS);
    const [newComment, setNewComment] = useState("");
    const [replyingTo, setReplyingTo] = useState<number | null>(null);
    const [replyContent, setReplyContent] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newComment.trim()) return;

        const comment: Comment = {
            id: Date.now(),
            author: "You",
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            content: newComment,
        };

        setComments([comment, ...comments]);
        setNewComment("");
    };

    const handleReplySubmit = (parentId: number) => {
        if (!replyContent.trim()) return;

        const reply: Comment = {
            id: Date.now(),
            author: "You",
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            content: replyContent,
        };

        setComments(comments.map(comment => {
            if (comment.id === parentId) {
                return {
                    ...comment,
                    replies: [...(comment.replies || []), reply]
                };
            }
            return comment;
        }));

        setReplyingTo(null);
        setReplyContent("");
    };

    return (
        <div className="mt-16 pt-16 border-t border-zinc-200 dark:border-zinc-800">
            <h3 className="text-2xl font-bold mb-8">Comments ({comments.length})</h3>

            <form onSubmit={handleSubmit} className="mb-12">
                <div className="flex gap-4">
                    <div className="flex-shrink-0 w-10 h-10 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-zinc-500">
                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                        </svg>
                    </div>
                    <div className="flex-grow">
                        <textarea
                            value={newComment}
                            onChange={(e) => setNewComment(e.target.value)}
                            placeholder="Join the discussion..."
                            rows={3}
                            className="w-full p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white resize-none transition-all"
                        />
                        <div className="mt-2 flex justify-end">
                            <button
                                type="submit"
                                disabled={!newComment.trim()}
                                className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded-full text-sm font-medium hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                            >
                                Post Comment
                            </button>
                        </div>
                    </div>
                </div>
            </form>

            <div className="space-y-8">
                {comments.map((comment) => (
                    <div key={comment.id} className="group">
                        <div className="flex gap-4">
                            <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 text-white flex items-center justify-center font-bold text-sm">
                                {comment.author[0]}
                            </div>
                            <div className="flex-grow">
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-semibold">{comment.author}</span>
                                    <span className="text-sm text-zinc-500">{comment.date}</span>
                                </div>
                                <p className="text-zinc-600 dark:text-zinc-300 mb-2">{comment.content}</p>
                                <button
                                    onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                                    className="text-sm text-zinc-500 hover:text-black dark:hover:text-white font-medium transition-colors"
                                >
                                    Reply
                                </button>

                                {replyingTo === comment.id && (
                                    <div className="mt-4 flex gap-3">
                                        <div className="flex-grow">
                                            <input
                                                type="text"
                                                value={replyContent}
                                                onChange={(e) => setReplyContent(e.target.value)}
                                                placeholder="Write a reply..."
                                                className="w-full px-4 py-2 rounded-full border border-zinc-200 dark:border-zinc-800 bg-transparent focus:outline-none focus:ring-2 focus:ring-black dark:focus:ring-white text-sm"
                                                autoFocus
                                            />
                                        </div>
                                        <button
                                            onClick={() => handleReplySubmit(comment.id)}
                                            disabled={!replyContent.trim()}
                                            className="px-4 py-2 bg-black text-white dark:bg-white dark:text-black rounded-full text-sm font-medium hover:opacity-80 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity"
                                        >
                                            Reply
                                        </button>
                                    </div>
                                )}

                                {comment.replies && comment.replies.length > 0 && (
                                    <div className="mt-4 pl-4 border-l-2 border-zinc-200 dark:border-zinc-800 space-y-4">
                                        {comment.replies.map((reply) => (
                                            <div key={reply.id} className="flex gap-3">
                                                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-pink-500 to-rose-500 text-white flex items-center justify-center font-bold text-xs">
                                                    {reply.author[0]}
                                                </div>
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className="font-semibold text-sm">{reply.author}</span>
                                                        <span className="text-xs text-zinc-500">{reply.date}</span>
                                                    </div>
                                                    <p className="text-sm text-zinc-600 dark:text-zinc-300">{reply.content}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
