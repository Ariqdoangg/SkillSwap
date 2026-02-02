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
            weekday: 'long',
            year: 'numeric',
            month: 'long',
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
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">My Sessions</h2>}
        >
            <Head title="Sessions" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {sessions.length === 0 ? (
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 text-center">
                            <div className="text-6xl mb-4">📅</div>
                            <h3 className="text-xl font-semibold mb-2">No Sessions Yet</h3>
                            <p className="text-gray-600">
                                Once you have an accepted match, you can schedule learning sessions here.
                            </p>
                        </div>
                    ) : (
                        <div className="space-y-6">
                            {/* Upcoming Sessions */}
                            {scheduledSessions.length > 0 && (
                                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-indigo-700 mb-4">
                                        Upcoming Sessions ({scheduledSessions.length})
                                    </h3>
                                    <div className="space-y-4">
                                        {scheduledSessions.map((session) => (
                                            <div key={session.id} className="border rounded-lg p-4 bg-indigo-50">
                                                <div className="flex justify-between items-start mb-3">
                                                    <div>
                                                        <p className="font-semibold">{formatDate(session.scheduled_at)}</p>
                                                        <p className="text-sm text-gray-600">{session.duration} minutes</p>
                                                    </div>
                                                    <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded text-xs">
                                                        Scheduled
                                                    </span>
                                                </div>

                                                <div className="text-sm mb-3">
                                                    <p>With: <strong>{getOtherUser(session).name}</strong></p>
                                                    <p className="text-green-600">Teaching: {session.match.offered_skill?.name}</p>
                                                    <p className="text-blue-600">Learning: {session.match.wanted_skill?.name}</p>
                                                </div>

                                                {session.notes && (
                                                    <p className="text-gray-600 text-sm mb-3 bg-white p-2 rounded">{session.notes}</p>
                                                )}

                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => handleComplete(session.id)}
                                                        className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
                                                    >
                                                        Mark Complete
                                                    </button>
                                                    <button
                                                        onClick={() => handleCancel(session.id)}
                                                        className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700"
                                                    >
                                                        Cancel
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Completed Sessions */}
                            {completedSessions.length > 0 && (
                                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-green-700 mb-4">
                                        Completed Sessions ({completedSessions.length})
                                    </h3>
                                    <div className="space-y-4">
                                        {completedSessions.map((session) => {
                                            const otherUser = getOtherUser(session);
                                            const hasReviewed = session.reviews?.some(r => r.reviewer_id === auth.user.id);
                                            
                                            return (
                                                <div key={session.id} className="border rounded-lg p-4 bg-green-50">
                                                    <div className="flex justify-between items-start">
                                                        <div>
                                                            <p className="font-semibold">{formatDate(session.scheduled_at)}</p>
                                                            <p className="text-sm text-gray-600">
                                                                With: {otherUser.name}
                                                            </p>
                                                            <p className="text-sm text-gray-500">
                                                                {session.match.offered_skill?.name} / {session.match.wanted_skill?.name}
                                                            </p>
                                                        </div>
                                                        <div className="text-right">
                                                            <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs block mb-2">
                                                                +{session.credits_exchanged || 1} credit
                                                            </span>
                                                            {hasReviewed ? (
                                                                <span className="text-gray-500 text-xs">Reviewed</span>
                                                            ) : (
                                                                <button
                                                                    onClick={() => openReviewModal(session)}
                                                                    className="bg-yellow-500 text-white px-3 py-1 rounded text-xs hover:bg-yellow-600"
                                                                >
                                                                    Leave Review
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
                                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-gray-500 mb-4">
                                        Cancelled Sessions ({cancelledSessions.length})
                                    </h3>
                                    <div className="space-y-4">
                                        {cancelledSessions.map((session) => (
                                            <div key={session.id} className="border rounded-lg p-4 bg-gray-50 opacity-60">
                                                <p className="font-semibold">{formatDate(session.scheduled_at)}</p>
                                                <p className="text-sm text-gray-600">
                                                    With: {getOtherUser(session).name}
                                                </p>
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
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                        <h3 className="text-lg font-semibold mb-4">
                            Rate Your Session with {getOtherUser(selectedSession).name}
                        </h3>

                        <form onSubmit={submitReview}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Rating
                                </label>
                                <div className="flex space-x-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <button
                                            key={star}
                                            type="button"
                                            onClick={() => setData('rating', star)}
                                            className={`text-3xl ${
                                                star <= data.rating ? 'text-yellow-500' : 'text-gray-300'
                                            } hover:scale-110 transition`}
                                        >
                                            ★
                                        </button>
                                    ))}
                                </div>
                                <p className="text-sm text-gray-500 mt-1">
                                    {data.rating === 1 && 'Poor'}
                                    {data.rating === 2 && 'Fair'}
                                    {data.rating === 3 && 'Good'}
                                    {data.rating === 4 && 'Very Good'}
                                    {data.rating === 5 && 'Excellent'}
                                </p>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Comment (Optional)
                                </label>
                                <textarea
                                    value={data.comment}
                                    onChange={(e) => setData('comment', e.target.value)}
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    rows="3"
                                    placeholder="Share your experience..."
                                    maxLength={500}
                                />
                                <p className="text-xs text-gray-400 mt-1">{data.comment.length}/500</p>
                            </div>

                            <div className="flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowReviewModal(false);
                                        setSelectedSession(null);
                                        reset();
                                    }}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600"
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
