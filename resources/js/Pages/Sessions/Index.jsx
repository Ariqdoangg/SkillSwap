import { Head, router, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

export default function SessionsIndex({ auth, sessions }) {
    const [showReviewModal, setShowReviewModal] = useState(false);
    const [selectedSession, setSelectedSession] = useState(null);

    const { data, setData, post, processing, reset } = useForm({
        session_id: '',
        rating: 5,
        comment: '',
    });

    const handleComplete = (sessionId) => {
        if (confirm('Mark this session as completed? Credits will be exchanged.')) {
            router.post(route('sessions.complete', sessionId));
        }
    };

    const handleCancel = (sessionId) => {
        if (confirm('Are you sure you want to cancel this session?')) {
            router.post(route('sessions.cancel', sessionId));
        }
    };

    const openReviewModal = (session) => {
        setSelectedSession(session);
        setData('session_id', session.id);
        setShowReviewModal(true);
    };

    const submitReview = (e) => {
        e.preventDefault();
        post(route('reviews.store'), {
            onSuccess: () => {
                setShowReviewModal(false);
                setSelectedSession(null);
                reset();
            },
        });
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-MY', {
            weekday: 'short',
            month: 'short',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
        });
    };

    const getOtherUser = (session) => {
        return session.match.requester.id === auth.user.id 
            ? session.match.receiver 
            : session.match.requester;
    };

    const scheduledSessions = sessions.filter(s => s.status === 'scheduled');
    const completedSessions = sessions.filter(s => s.status === 'completed');
    const cancelledSessions = sessions.filter(s => s.status === 'cancelled');

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div>
                    <h2 className="font-bold text-2xl text-gray-800 leading-tight">My Sessions 📅</h2>
                    <p className="text-gray-500 text-sm mt-1">Track your skill exchange sessions</p>
                </div>
            }
        >
            <Head title="Sessions" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {sessions.length === 0 ? (
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                            <div className="w-24 h-24 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                                <span className="text-5xl">📅</span>
                            </div>
                            <h3 className="text-2xl font-bold text-gray-800 mb-2">No Sessions Yet</h3>
                            <p className="text-gray-500 mb-6 max-w-md mx-auto">
                                Once you have an accepted match, you can schedule learning sessions from the chat.
                            </p>
                            <a
                                href={route('matches.index')}
                                className="inline-block bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition shadow-lg"
                            >
                                View My Matches
                            </a>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Upcoming Sessions */}
                            {scheduledSessions.length > 0 && (
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
                                        <div className="flex items-center">
                                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                                                <span className="text-2xl">🗓️</span>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-white">Upcoming Sessions</h3>
                                                <p className="text-indigo-100 text-sm">{scheduledSessions.length} scheduled</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-6 space-y-4">
                                        {scheduledSessions.map((session) => (
                                            <div key={session.id} className="bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl p-5 border border-indigo-100">
                                                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                    <div className="flex items-center">
                                                        <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-xl mr-4">
                                                            {getOtherUser(session).name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="font-bold text-gray-800">{getOtherUser(session).name}</p>
                                                            <p className="text-indigo-600 text-sm font-medium">{formatDate(session.scheduled_at)}</p>
                                                            <p className="text-gray-500 text-xs">{session.duration} minutes</p>
                                                        </div>
                                                    </div>

                                                    <div className="flex flex-col md:flex-row gap-2">
                                                        <div className="flex items-center bg-white rounded-lg px-3 py-2">
                                                            <span className="text-emerald-500 mr-2">{session.match.offered_skill?.icon}</span>
                                                            <span className="text-sm text-gray-600">{session.match.offered_skill?.name}</span>
                                                        </div>
                                                        <div className="flex items-center bg-white rounded-lg px-3 py-2">
                                                            <span className="text-blue-500 mr-2">{session.match.wanted_skill?.icon}</span>
                                                            <span className="text-sm text-gray-600">{session.match.wanted_skill?.name}</span>
                                                        </div>
                                                    </div>

                                                    <div className="flex gap-2">
                                                        <button
                                                            onClick={() => handleComplete(session.id)}
                                                            className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:from-emerald-600 hover:to-teal-700 transition shadow"
                                                        >
                                                            ✓ Complete
                                                        </button>
                                                        <button
                                                            onClick={() => handleCancel(session.id)}
                                                            className="bg-gray-100 text-gray-600 px-4 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
                                                        >
                                                            Cancel
                                                        </button>
                                                    </div>
                                                </div>

                                                {session.notes && (
                                                    <div className="mt-3 bg-white rounded-lg p-3">
                                                        <p className="text-gray-600 text-sm">📝 {session.notes}</p>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Completed Sessions */}
                            {completedSessions.length > 0 && (
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6">
                                        <div className="flex items-center">
                                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                                                <span className="text-2xl">✅</span>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-white">Completed Sessions</h3>
                                                <p className="text-emerald-100 text-sm">{completedSessions.length} completed</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-6 space-y-4">
                                        {completedSessions.map((session) => {
                                            const otherUser = getOtherUser(session);
                                            const hasReviewed = session.reviews?.some(r => r.reviewer_id === auth.user.id);

                                            return (
                                                <div key={session.id} className="bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-100">
                                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                                        <div className="flex items-center">
                                                            <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-xl flex items-center justify-center text-white font-bold text-xl mr-4">
                                                                {otherUser.name.charAt(0)}
                                                            </div>
                                                            <div>
                                                                <p className="font-bold text-gray-800">{otherUser.name}</p>
                                                                <p className="text-emerald-600 text-sm font-medium">{formatDate(session.scheduled_at)}</p>
                                                                <div className="flex items-center mt-1">
                                                                    <span className="bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full font-medium">
                                                                        +{session.credits_exchanged || 1} credit
                                                                    </span>
                                                                </div>
                                                            </div>
                                                        </div>

                                                        <div>
                                                            {hasReviewed ? (
                                                                <span className="inline-flex items-center bg-gray-100 text-gray-500 px-4 py-2 rounded-lg text-sm">
                                                                    ✓ Reviewed
                                                                </span>
                                                            ) : (
                                                                <button
                                                                    onClick={() => openReviewModal(session)}
                                                                    className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-lg font-medium hover:from-yellow-500 hover:to-orange-600 transition shadow"
                                                                >
                                                                    ⭐ Leave Review
                                                                </button>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Cancelled Sessions */}
                            {cancelledSessions.length > 0 && (
                                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                                    <div className="bg-gradient-to-r from-gray-400 to-gray-500 p-6">
                                        <div className="flex items-center">
                                            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                                                <span className="text-2xl">❌</span>
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold text-white">Cancelled Sessions</h3>
                                                <p className="text-gray-200 text-sm">{cancelledSessions.length} cancelled</p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="p-6 space-y-4">
                                        {cancelledSessions.map((session) => (
                                            <div key={session.id} className="bg-gray-50 rounded-xl p-5 border border-gray-200 opacity-60">
                                                <div className="flex items-center">
                                                    <div className="w-14 h-14 bg-gray-300 rounded-xl flex items-center justify-center text-white font-bold text-xl mr-4">
                                                        {getOtherUser(session).name.charAt(0)}
                                                    </div>
                                                    <div>
                                                        <p className="font-bold text-gray-600">{getOtherUser(session).name}</p>
                                                        <p className="text-gray-500 text-sm">{formatDate(session.scheduled_at)}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Review Modal */}
            {showReviewModal && selectedSession && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl">
                        <div className="flex items-center mb-6">
                            <div className="w-12 h-12 bg-yellow-100 rounded-xl flex items-center justify-center mr-4">
                                <span className="text-2xl">⭐</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">Rate Your Session</h3>
                                <p className="text-gray-500 text-sm">with {getOtherUser(selectedSession).name}</p>
                            </div>
                        </div>

                        <form onSubmit={submitReview}>
                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-3">Rating</label>
                                <div className="flex justify-center space-x-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setData('rating', star)}
                                            className={`text-4xl transition transform hover:scale-110 ${
                                                star <= data.rating ? 'text-yellow-400' : 'text-gray-300'
                                            }`}
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                                <p className="text-center text-gray-500 text-sm mt-2">
                                    {data.rating === 1 && 'Poor'}
                                    {data.rating === 2 && 'Fair'}
                                    {data.rating === 3 && 'Good'}
                                    {data.rating === 4 && 'Very Good'}
                                    {data.rating === 5 && 'Excellent!'}
                                </p>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Comment (Optional)</label>
                                <textarea
                                    value={data.comment}
                                    onChange={(e) => setData('comment', e.target.value)}
                                    className="w-full border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500"
                                    rows="3"
                                    placeholder="Share your experience..."
                                    maxLength={500}
                                />
                                <p className="text-xs text-gray-400 mt-1 text-right">{data.comment.length}/500</p>
                            </div>

                            <div className="flex space-x-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowReviewModal(false);
                                        setSelectedSession(null);
                                        reset();
                                    }}
                                    className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="flex-1 py-3 px-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-white rounded-xl font-semibold hover:from-yellow-500 hover:to-orange-600 transition shadow-lg"
                                >
                                    {processing ? 'Submitting...' : 'Submit Review'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
