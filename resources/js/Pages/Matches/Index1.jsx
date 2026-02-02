import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function MatchesIndex({ auth, sentMatches, receivedMatches }) {
    const handleAccept = (matchId) => {
        router.post(route('matches.accept', matchId));
    };

    const handleReject = (matchId) => {
        router.post(route('matches.reject', matchId));
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">My Matches</h2>}
        >
            <Head title="My Matches" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="mb-6">
                        <Link
                            href={route('matches.find')}
                            className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700 inline-block"
                        >
                            🔍 Find New Matches
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Received Requests */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-orange-700 mb-4">
                                📥 Received Requests ({receivedMatches.filter(m => m.status === 'pending').length})
                            </h3>

                            {receivedMatches.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">No requests received yet.</p>
                            ) : (
                                <div className="space-y-4">
                                    {receivedMatches.map((match) => (
                                        <div key={match.id} className="border rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-3">
                                                <div>
                                                    <p className="font-semibold">{match.requester.name}</p>
                                                    <p className="text-sm text-gray-500">{match.requester.email}</p>
                                                </div>
                                                <span className={`px-2 py-1 rounded text-xs ${
                                                    match.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    match.status === 'accepted' ? 'bg-green-100 text-green-800' :
                                                    'bg-red-100 text-red-800'
                                                }`}>
                                                    {match.status}
                                                </span>
                                            </div>

                                            <div className="text-sm mb-3">
                                                <p className="text-green-600">
                                                    They teach: {match.offered_skill?.icon} {match.offered_skill?.name}
                                                </p>
                                                <p className="text-blue-600">
                                                    They want: {match.wanted_skill?.icon} {match.wanted_skill?.name}
                                                </p>
                                            </div>

                                            {match.message && (
                                                <p className="text-gray-600 text-sm italic mb-3">"{match.message}"</p>
                                            )}

                                            {match.status === 'pending' && (
                                                <div className="flex space-x-2">
                                                    <button
                                                        onClick={() => handleAccept(match.id)}
                                                        className="flex-1 bg-green-600 text-white py-2 rounded hover:bg-green-700"
                                                    >
                                                        Accept
                                                    </button>
                                                    <button
                                                        onClick={() => handleReject(match.id)}
                                                        className="flex-1 bg-red-600 text-white py-2 rounded hover:bg-red-700"
                                                    >
                                                        Reject
                                                    </button>
                                                </div>
                                            )}

                                            {match.status === 'accepted' && (
                                                <Link
                                                    href={route('messages.index', match.id)}
                                                    className="block text-center bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
                                                >
                                                    💬 Chat
                                                </Link>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Sent Requests */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-blue-700 mb-4">
                                📤 Sent Requests ({sentMatches.length})
                            </h3>

                            {sentMatches.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">You haven't sent any requests yet.</p>
                            ) : (
                                <div className="space-y-4">
                                    {sentMatches.map((match) => (
                                        <div key={match.id} className="border rounded-lg p-4">
                                            <div className="flex justify-between items-start mb-3">
                                                <div>
                                                    <p className="font-semibold">{match.receiver.name}</p>
                                                    <p className="text-sm text-gray-500">{match.receiver.email}</p>
                                                </div>
                                                <span className={`px-2 py-1 rounded text-xs ${
                                                    match.status === 'pending' ? 'bg-yellow-100 text-yellow-800' :
                                                    match.status === 'accepted' ? 'bg-green-100 text-green-800' :
                                                    'bg-red-100 text-red-800'
                                                }`}>
                                                    {match.status}
                                                </span>
                                            </div>

                                            <div className="text-sm mb-3">
                                                <p className="text-green-600">
                                                    You offer: {match.offered_skill?.icon} {match.offered_skill?.name}
                                                </p>
                                                <p className="text-blue-600">
                                                    You want: {match.wanted_skill?.icon} {match.wanted_skill?.name}
                                                </p>
                                            </div>

                                            {match.status === 'accepted' && (
                                                <Link
                                                    href={route('messages.index', match.id)}
                                                    className="block text-center bg-indigo-600 text-white py-2 rounded hover:bg-indigo-700"
                                                >
                                                    💬 Chat
                                                </Link>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
