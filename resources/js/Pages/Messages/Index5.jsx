import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useEffect, useRef, useState } from 'react';

export default function MessagesIndex({ auth, match, messages: initialMessages }) {
    const messagesEndRef = useRef(null);
    const otherUser = match.requester.id === auth.user.id ? match.receiver : match.requester;
    const [showScheduleModal, setShowScheduleModal] = useState(false);
    const [messages, setMessages] = useState(initialMessages);
    const [isTyping, setIsTyping] = useState(false);

    const { data, setData, post, processing, reset } = useForm({
        match_id: match.id,
        content: '',
    });

    const { data: sessionData, setData: setSessionData, post: postSession, processing: sessionProcessing, reset: resetSession } = useForm({
        match_id: match.id,
        scheduled_at: '',
        duration: 60,
        notes: '',
    });

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    // Real-time listener
    useEffect(() => {
        if (window.Echo) {
            const channel = window.Echo.private(`match.${match.id}`);
            
            channel.listen('MessageSent', (e) => {
                setMessages((prev) => [...prev, {
                    id: e.id,
                    match_id: e.match_id,
                    sender_id: e.sender_id,
                    content: e.content,
                    created_at: e.created_at,
                    sender: e.sender,
                }]);
            });

            return () => {
                channel.stopListening('MessageSent');
                window.Echo.leave(`match.${match.id}`);
            };
        }
    }, [match.id]);

    const submit = (e) => {
        e.preventDefault();
        if (!data.content.trim()) return;
        
        const newMessage = {
            id: Date.now(),
            match_id: match.id,
            sender_id: auth.user.id,
            content: data.content,
            created_at: new Date().toISOString(),
            sender: auth.user,
        };
        
        setMessages((prev) => [...prev, newMessage]);
        
        post(route('messages.store'), {
            onSuccess: () => reset('content'),
            onError: () => {
                setMessages((prev) => prev.filter(m => m.id !== newMessage.id));
            },
            preserveScroll: true,
        });
    };

    const submitSession = (e) => {
        e.preventDefault();
        postSession(route('sessions.store'), {
            onSuccess: () => {
                setShowScheduleModal(false);
                resetSession();
            },
        });
    };

    const formatTime = (dateString) => {
        return new Date(dateString).toLocaleTimeString('en-MY', {
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-MY', {
            weekday: 'long',
            month: 'short',
            day: 'numeric',
        });
    };

    const getMinDateTime = () => {
        const now = new Date();
        now.setHours(now.getHours() + 1);
        return now.toISOString().slice(0, 16);
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <div className="flex items-center">
                        <a href={route('matches.index')} className="mr-4 text-gray-500 hover:text-gray-700">
                            Back
                        </a>
                        <div>
                            <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                                Chat with {otherUser.name}
                            </h2>
                            <p className="text-sm text-gray-500">
                                {match.offered_skill?.name} - {match.wanted_skill?.name}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" title="Real-time enabled"></div>
                        <button
                            onClick={() => setShowScheduleModal(true)}
                            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm"
                        >
                            Schedule Session
                        </button>
                    </div>
                </div>
            }
        >
            <Head title={`Chat with ${otherUser.name}`} />

            <div className="py-6">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg flex flex-col" style={{ height: '70vh' }}>
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.length === 0 ? (
                                <div className="text-center text-gray-500 py-8">
                                    <div className="text-4xl mb-2">👋</div>
                                    <p>Start the conversation! Say hello to {otherUser.name}.</p>
                                </div>
                            ) : (
                                messages.map((message, index) => {
                                    const isMe = message.sender_id === auth.user.id;
                                    const showDateHeader = index === 0 || 
                                        formatDate(message.created_at) !== formatDate(messages[index - 1].created_at);

                                    return (
                                        <div key={message.id}>
                                            {showDateHeader && (
                                                <div className="text-center text-gray-400 text-xs my-4">
                                                    {formatDate(message.created_at)}
                                                </div>
                                            )}
                                            <div className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-2 rounded-lg ${
                                                    isMe 
                                                        ? 'bg-indigo-600 text-white rounded-br-none' 
                                                        : 'bg-gray-200 text-gray-800 rounded-bl-none'
                                                }`}>
                                                    <p className="break-words">{message.content}</p>
                                                    <p className={`text-xs mt-1 ${isMe ? 'text-indigo-200' : 'text-gray-500'}`}>
                                                        {formatTime(message.created_at)}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })
                            )}
                            
                            {isTyping && (
                                <div className="flex justify-start">
                                    <div className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg rounded-bl-none">
                                        <div className="flex space-x-1">
                                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce"></div>
                                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                            <div className="w-2 h-2 bg-gray-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                        </div>
                                    </div>
                                </div>
                            )}
                            
                            <div ref={messagesEndRef} />
                        </div>

                        <div className="border-t p-4">
                            <form onSubmit={submit} className="flex space-x-2">
                                <input
                                    type="text"
                                    value={data.content}
                                    onChange={(e) => setData('content', e.target.value)}
                                    placeholder="Type a message..."
                                    className="flex-1 border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    autoFocus
                                />
                                <button
                                    type="submit"
                                    disabled={processing || !data.content.trim()}
                                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 disabled:opacity-50"
                                >
                                    Send
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            {showScheduleModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                        <h3 className="text-lg font-semibold mb-4">
                            Schedule a Session with {otherUser.name}
                        </h3>

                        <form onSubmit={submitSession}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Date and Time
                                </label>
                                <input
                                    type="datetime-local"
                                    value={sessionData.scheduled_at}
                                    onChange={(e) => setSessionData('scheduled_at', e.target.value)}
                                    min={getMinDateTime()}
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    required
                                />
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Duration
                                </label>
                                <select
                                    value={sessionData.duration}
                                    onChange={(e) => setSessionData('duration', e.target.value)}
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    <option value="30">30 minutes</option>
                                    <option value="60">1 hour</option>
                                    <option value="90">1.5 hours</option>
                                    <option value="120">2 hours</option>
                                    <option value="180">3 hours</option>
                                </select>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Notes (Meeting link, location, etc.)
                                </label>
                                <textarea
                                    value={sessionData.notes}
                                    onChange={(e) => setSessionData('notes', e.target.value)}
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    rows="3"
                                    placeholder="e.g., Google Meet link, cafe address..."
                                />
                            </div>

                            <div className="flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => setShowScheduleModal(false)}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={sessionProcessing}
                                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                                >
                                    {sessionProcessing ? 'Scheduling...' : 'Schedule Session'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
