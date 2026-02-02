import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import {
    Handshake, Search, MessageCircle, Check, X, Clock,
    ArrowRight, UserPlus, Send, Inbox
} from 'lucide-react';

function StatusBadge({ status }) {
    const styles = {
        pending: 'bg-amber-50 text-amber-700 border-amber-200',
        accepted: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        rejected: 'bg-red-50 text-red-700 border-red-200',
    };

    return (
        <span className={`text-xs px-2.5 py-1 rounded-full border font-medium capitalize ${styles[status] || styles.pending}`}>
            {status}
        </span>
    );
}

function MatchCard({ match, type }) {
    const user = match.user || match.sender || match.receiver || {};

    return (
        <div className="bg-white rounded-xl border border-neutral-200/60 p-5 hover:shadow-soft transition-all duration-300 hover:-translate-y-0.5 animate-slide-up">
            <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 gradient-brand rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {user.name?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-neutral-900">{user.name}</p>
                        <p className="text-xs text-neutral-400">{user.email}</p>
                    </div>
                </div>
                <StatusBadge status={match.status} />
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
                <div className="bg-surface-50 rounded-lg p-3">
                    <p className="text-xs text-neutral-400 mb-1">They offer</p>
                    <p className="text-sm font-medium text-emerald-700">{match.offered_skill || match.they_offer || '—'}</p>
                </div>
                <div className="bg-surface-50 rounded-lg p-3">
                    <p className="text-xs text-neutral-400 mb-1">They want</p>
                    <p className="text-sm font-medium text-violet-700">{match.wanted_skill || match.they_want || '—'}</p>
                </div>
            </div>

            <div className="flex gap-2">
                {match.status === 'pending' && type === 'received' && (
                    <>
                        <button
                            onClick={() => router.post(route('matches.accept', match.id))}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-emerald-500 text-white rounded-xl text-sm font-semibold hover:bg-emerald-600 transition-all duration-200 hover:shadow-md"
                        >
                            <Check size={15} />
                            Accept
                        </button>
                        <button
                            onClick={() => router.post(route('matches.reject', match.id))}
                            className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-neutral-100 text-neutral-600 rounded-xl text-sm font-semibold hover:bg-neutral-200 transition-all duration-200"
                        >
                            <X size={15} />
                            Decline
                        </button>
                    </>
                )}
                {match.status === 'accepted' && (
                    <Link
                        href={route('matches.chat', match.id)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2.5 bg-gradient-to-r from-brand-600 to-violet-600 text-white rounded-xl text-sm font-semibold hover:shadow-glow-brand transition-all duration-300 hover:-translate-y-0.5"
                    >
                        <MessageCircle size={15} />
                        Chat Now
                    </Link>
                )}
            </div>
        </div>
    );
}

function EmptyState({ icon: Icon, title, sub, action }) {
    return (
        <div className="text-center py-12">
            <div className="mx-auto w-16 h-16 bg-neutral-100 rounded-2xl flex items-center justify-center mb-4">
                <Icon size={28} className="text-neutral-300" />
            </div>
            <p className="text-sm font-medium text-neutral-500">{title}</p>
            <p className="text-xs text-neutral-400 mt-1">{sub}</p>
            {action && (
                <Link
                    href={action.href}
                    className="inline-flex items-center gap-1.5 mt-4 text-sm text-brand-600 font-medium hover:underline"
                >
                    {action.label}
                    <ArrowRight size={14} />
                </Link>
            )}
        </div>
    );
}

export default function Index({ receivedRequests = [], sentRequests = [] }) {
    return (
        <AuthenticatedLayout>
            <Head title="Matches" />

            <div className="space-y-8 animate-fade-in">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div>
                        <div className="flex items-center gap-2">
                            <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">My Matches</h1>
                            <Handshake size={24} className="text-amber-500" />
                        </div>
                        <p className="text-neutral-500 mt-1">Manage your skill exchange connections</p>
                    </div>
                    <Link
                        href={route('matches.find')}
                        className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-brand-600 to-violet-600 text-white rounded-xl text-sm font-semibold shadow-glow-brand hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                    >
                        <Search size={16} />
                        Find New Matches
                    </Link>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Received */}
                    <div className="rounded-2xl border border-neutral-200/60 shadow-card overflow-hidden">
                        <div className="bg-gradient-to-r from-orange-500 to-pink-500 px-6 py-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                                    <Inbox size={20} className="text-white" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">Received Requests</h2>
                                    <p className="text-sm text-white/70">{receivedRequests.length} requests</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-5 bg-gradient-to-b from-orange-50/20 to-white space-y-3">
                            {receivedRequests.length > 0 ? (
                                receivedRequests.map((match) => (
                                    <MatchCard key={match.id} match={match} type="received" />
                                ))
                            ) : (
                                <EmptyState
                                    icon={Inbox}
                                    title="No requests received yet"
                                    sub="When someone wants to exchange skills with you, it'll appear here"
                                />
                            )}
                        </div>
                    </div>

                    {/* Sent */}
                    <div className="rounded-2xl border border-neutral-200/60 shadow-card overflow-hidden">
                        <div className="bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-4">
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                                    <Send size={20} className="text-white" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold text-white">Sent Requests</h2>
                                    <p className="text-sm text-white/70">{sentRequests.length} requests</p>
                                </div>
                            </div>
                        </div>
                        <div className="p-5 bg-gradient-to-b from-violet-50/20 to-white space-y-3">
                            {sentRequests.length > 0 ? (
                                sentRequests.map((match) => (
                                    <MatchCard key={match.id} match={match} type="sent" />
                                ))
                            ) : (
                                <EmptyState
                                    icon={UserPlus}
                                    title="No requests sent yet"
                                    sub="Find skill partners to connect with"
                                    action={{ label: 'Find skill partners to connect with', href: route('matches.find') }}
                                />
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
