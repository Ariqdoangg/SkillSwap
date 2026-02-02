import { Head, Link, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function MatchesIndex({ auth, sentMatches, receivedMatches }) {
    const handleAccept = (matchId) => {
        router.post(route('matches.accept', matchId));
    };

    const handleReject = (matchId) => {
        if (confirm('Are you sure you want to reject this request?')) {
            router.post(route('matches.reject', matchId));
        }
    };

    const getStatusBadge = (status) => {
        const badges = {
            pending: 'bg-yellow-100 text-yellow-700 border-yellow-200',
            accepted: 'bg-emerald-100 text-emerald-700 border-emerald-200',
            rejected: 'bg-red-100 text-red-700 border-red-200',
        };
        return badges[status] || badges.pending;
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="font-bold text-2xl text-gray-800 leading-tight">My Matches 🤝</h2>
                        <p className="text-gray-500 text-sm mt-1">Manage your skill exchange connections</p>
                    </div>
                    <Link
                        href={route('matches.find')}
                        className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition shadow-lg shadow-indigo-200 flex items-center"
                    >
                        <span className="mr-2">🔍</span>
                        Find New Matches
                    </Link>
                </div>
            }
        >
            <Head title="My Matches" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Received Requests */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gradient-to-r from-orange-500 to-pink-600 p-6">
                                <div className="flex items-center">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                                        <span className="text-2xl">📥</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">Received Requests</h3>
                                        <p className="text-orange-100 text-sm">{receivedMatches.length} requests</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6">
                                {receivedMatches.length === 0 ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 bg-orange-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                            <span className="text-3xl">📥</span>
                                        </div>
                                        <p className="text-gray-500 mb-2">No requests received yet</p>
                                        <p className="text-gray-400 text-sm">When someone wants to swap skills with you, it'll show here</p>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {receivedMatches.map((match) => (
                                            <div key={match.id} className="bg-gradient-to-r from-gray-50 to-orange-50 rounded-xl p-4 border border-orange-100">
                                                <div className="flex items-start justify-between mb-3">
                                                    <Link href={route('users.show', match.requester.id)} className="flex items-center group">
                                                        <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-pink-500 rounded-xl flex items-center justify-center text-white font-bold text-lg mr-3 group-hover:scale-105 transition">
                                                            {match.requester.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-gray-800 group-hover:text-indigo-600 transition">{match.requester.name}</p>
                                                            <p className="text-gray-400 text-xs">{match.requester.email}</p>
                                                        </div>
                                                    </Link>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(match.status)}`}>
                                                        {match.status}
                                                    </span>
                                                </div>

                                                <div className="grid grid-cols-2 gap-2 mb-3">
                                                    <div className="bg-white rounded-lg p-2 text-center">
                                                        <p className="text-xs text-gray-400">They offer</p>
                                                        <p className="font-medium text-emerald-600 text-sm">{match.offered_skill?.icon} {match.offered_skill?.name}</p>
                                                    </div>
                                                    <div className="bg-white rounded-lg p-2 text-center">
                                                        <p className="text-xs text-gray-400">They want</p>
                                                        <p className="font-medium text-blue-600 text-sm">{match.wanted_skill?.icon} {match.wanted_skill?.name}</p>
                                                    </div>
                                                </div>

                                                {match.status === 'pending' && (
                                                    <div className="flex space-x-2">
                                                        <button
                                                            onClick={() => handleAccept(match.id)}
                                                            className="flex-1 bg-gradient-to-r from-emerald-500 to-teal-600 text-white py-2 rounded-lg font-medium hover:from-emerald-600 hover:to-teal-700 transition shadow"
                                                        >
                                                            ✓ Accept
                                                        </button>
                                                        <button
                                                            onClick={() => handleReject(match.id)}
                                                            className="flex-1 bg-gray-100 text-gray-600 py-2 rounded-lg font-medium hover:bg-gray-200 transition"
                                                        >
                                                            ✕ Decline
                                                        </button>
                                                    </div>
                                                )}

                                                {match.status === 'accepted' && (
                                                    <Link
                                                        href={route('messages.index', match.id)}
                                                        className="block w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-2 rounded-lg font-medium text-center hover:from-indigo-600 hover:to-purple-700 transition shadow"
                                                    >
                                                        💬 Chat Now
                                                    </Link>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Sent Requests */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
                                <div className="flex items-center">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                                        <span className="text-2xl">📤</span>
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-bold text-white">Sent Requests</h3>
                                        <p className="text-indigo-100 text-sm">{sentMatches.length} requests</p>
                                    </div>
                                </div>
                            </div>

                            <div className="p-6">
                                {sentMatches.length === 0 ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                            <span className="text-3xl">📤</span>
                                        </div>
                                        <p className="text-gray-500 mb-2">No requests sent yet</p>
                                        <Link href={route('matches.find')} className="text-indigo-600 text-sm underline">
                                            Find skill partners to connect with
                                        </Link>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {sentMatches.map((match) => (
                                            <div key={match.id} className="bg-gradient-to-r from-gray-50 to-indigo-50 rounded-xl p-4 border border-indigo-100">
                                                <div className="flex items-start justify-between mb-3">
                                                    <Link href={route('users.show', match.receiver.id)} className="flex items-center group">
                                                        <div className="w-12 h-12 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-lg mr-3 group-hover:scale-105 transition">
                                                            {match.receiver.name.charAt(0)}
                                                        </div>
                                                        <div>
                                                            <p className="font-semibold text-gray-800 group-hover:text-indigo-600 transition">{match.receiver.name}</p>
                                                            <p className="text-gray-400 text-xs">{match.receiver.email}</p>
                                                        </div>
                                                    </Link>
                                                    <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusBadge(match.status)}`}>
                                                        {match.status}
                                                    </span>
                                                </div>

                                                <div className="grid grid-cols-2 gap-2 mb-3">
                                                    <div className="bg-white rounded-lg p-2 text-center">
                                                        <p className="text-xs text-gray-400">You offer</p>
                                                        <p className="font-medium text-emerald-600 text-sm">{match.offered_skill?.icon} {match.offered_skill?.name}</p>
                                                    </div>
                                                    <div className="bg-white rounded-lg p-2 text-center">
                                                        <p className="text-xs text-gray-400">You want</p>
                                                        <p className="font-medium text-blue-600 text-sm">{match.wanted_skill?.icon} {match.wanted_skill?.name}</p>
                                                    </div>
                                                </div>

                                                {match.status === 'pending' && (
                                                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-2 text-center">
                                                        <p className="text-yellow-700 text-sm">⏳ Waiting for response...</p>
                                                    </div>
                                                )}

                                                {match.status === 'accepted' && (
                                                    <Link
                                                        href={route('messages.index', match.id)}
                                                        className="block w-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-2 rounded-lg font-medium text-center hover:from-indigo-600 hover:to-purple-700 transition shadow"
                                                    >
                                                        💬 Chat Now
                                                    </Link>
                                                )}

                                                {match.status === 'rejected' && (
                                                    <div className="bg-red-50 border border-red-200 rounded-lg p-2 text-center">
                                                        <p className="text-red-600 text-sm">Request was declined</p>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
