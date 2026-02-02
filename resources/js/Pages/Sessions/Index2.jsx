import { Head, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SessionsIndex({ auth, sessions }) {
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
                                        📅 Upcoming Sessions ({scheduledSessions.length})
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
                                                    <p>With: <strong>{session.match.requester.id === auth.user.id ? session.match.receiver.name : session.match.requester.name}</strong></p>
                                                    <p className="text-green-600">Teaching: {session.match.offered_skill?.name}</p>
                                                    <p className="text-blue-600">Learning: {session.match.wanted_skill?.name}</p>
                                                </div>

                                                {session.notes && (
                                                    <p className="text-gray-600 text-sm mb-3">📝 {session.notes}</p>
                                                )}

                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => handleComplete(session.id)}
                                                        className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
                                                    >
                                                        ✓ Mark Complete
                                                    </button>
                                                    <button
                                                        onClick={() => handleCancel(session.id)}
                                                        className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700"
                                                    >
                                                        ✕ Cancel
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
                                        ✅ Completed Sessions ({completedSessions.length})
                                    </h3>
                                    <div className="space-y-4">
                                        {completedSessions.map((session) => (
                                            <div key={session.id} className="border rounded-lg p-4 bg-green-50">
                                                <div className="flex justify-between items-start">
                                                    <div>
                                                        <p className="font-semibold">{formatDate(session.scheduled_at)}</p>
                                                        <p className="text-sm text-gray-600">
                                                            With: {session.match.requester.id === auth.user.id ? session.match.receiver.name : session.match.requester.name}
                                                        </p>
                                                    </div>
                                                    <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                                                        +{session.credits_exchanged} credit
                                                    </span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Cancelled Sessions */}
                            {cancelledSessions.length > 0 && (
                                <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                                    <h3 className="text-lg font-semibold text-gray-500 mb-4">
                                        ❌ Cancelled Sessions ({cancelledSessions.length})
                                    </h3>
                                    <div className="space-y-4">
                                        {cancelledSessions.map((session) => (
                                            <div key={session.id} className="border rounded-lg p-4 bg-gray-50 opacity-60">
                                                <p className="font-semibold">{formatDate(session.scheduled_at)}</p>
                                                <p className="text-sm text-gray-600">
                                                    With: {session.match.requester.id === auth.user.id ? session.match.receiver.name : session.match.requester.name}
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
        </AuthenticatedLayout>
    );
}
