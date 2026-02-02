import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useEffect, useRef } from 'react';

export default function MessagesIndex({ auth, match, messages }) {
    const messagesEndRef = useRef(null);
    const otherUser = match.requester.id === auth.user.id ? match.receiver : match.requester;

    const { data, setData, post, processing, reset } = useForm({
        match_id: match.id,
        content: '',
    });

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const submit = (e) => {
        e.preventDefault();
        if (!data.content.trim()) return;

        post(route('messages.store'), {
            onSuccess: () => reset('content'),
            preserveScroll: true,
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

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center">
                    <a href={route('matches.index')} className="mr-4 text-gray-500 hover:text-gray-700">
                        ← Back
                    </a>
                    <div>
                        <h2 className="font-semibold text-xl text-gray-800 leading-tight">
                            Chat with {otherUser.name}
                        </h2>
                        <p className="text-sm text-gray-500">
                            {match.offered_skill?.name} ↔ {match.wanted_skill?.name}
                        </p>
                    </div>
                </div>
            }
        >
            <Head title={`Chat with ${otherUser.name}`} />

            <div className="py-6">
                <div className="max-w-4xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg flex flex-col" style={{ height: '70vh' }}>
                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-4">
                            {messages.length === 0 ? (
                                <div className="text-center text-gray-500 py-8">
                                    <div className="text-4xl mb-2">👋</div>
                                    <p>Start the conversation! Say hello to {otherUser.name}.</p>
                                </div>
                            ) : (
                                messages.map((message, index) => {
                                    const isMe = message.sender_id === auth.user.id;
                                    const showDate = index === 0 ||
                                        formatDate(message.created_at) !== formatDate(messages[index - 1].created_at);

                                    return (
                                        <div key={message.id}>
                                            {showDate && (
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
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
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
        </AuthenticatedLayout>
    );
}
