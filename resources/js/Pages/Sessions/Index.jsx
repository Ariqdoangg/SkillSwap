import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import { CalendarDays, Handshake, Clock, CheckCircle2, XCircle } from 'lucide-react';

function SessionCard({ session }) {
    const statusConfig = {
        upcoming: { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-200', icon: Clock },
        completed: { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-200', icon: CheckCircle2 },
        cancelled: { bg: 'bg-red-50', text: 'text-red-700', border: 'border-red-200', icon: XCircle },
    };

    const config = statusConfig[session.status] || statusConfig.upcoming;
    const StatusIcon = config.icon;

    return (
        <div className="bg-white rounded-xl border border-neutral-200/60 p-5 hover:shadow-soft transition-all duration-300 hover:-translate-y-0.5">
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 gradient-accent rounded-full flex items-center justify-center text-white font-semibold text-sm">
                        {session.partner?.name?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-neutral-900">{session.partner?.name}</p>
                        <p className="text-xs text-neutral-400">{session.skill}</p>
                    </div>
                </div>
                <span className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border font-medium capitalize ${config.bg} ${config.text} ${config.border}`}>
                    <StatusIcon size={12} />
                    {session.status}
                </span>
            </div>

            <div className="flex items-center gap-2 text-xs text-neutral-500">
                <CalendarDays size={13} />
                <span>{session.scheduled_at || session.date}</span>
            </div>
        </div>
    );
}

export default function Index({ sessions = [] }) {
    return (
        <AuthenticatedLayout>
            <Head title="Sessions" />

            <div className="space-y-8 animate-fade-in">
                {/* Header */}
                <div>
                    <div className="flex items-center gap-2">
                        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">My Sessions</h1>
                        <CalendarDays size={24} className="text-brand-500" />
                    </div>
                    <p className="text-neutral-500 mt-1">Track your skill exchange sessions</p>
                </div>

                {/* Content */}
                {sessions.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {sessions.map((session) => (
                            <SessionCard key={session.id} session={session} />
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-2xl border border-neutral-200/60 shadow-card">
                        <div className="text-center py-16 px-6">
                            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-brand-50 to-violet-50 rounded-2xl flex items-center justify-center mb-5">
                                <CalendarDays size={36} className="text-brand-400" />
                            </div>
                            <h3 className="text-lg font-semibold text-neutral-800">No Sessions Yet</h3>
                            <p className="text-sm text-neutral-400 mt-2 max-w-sm mx-auto">
                                Once you have an accepted match, you can schedule learning sessions from the chat.
                            </p>
                            <Link
                                href={route('matches.index')}
                                className="inline-flex items-center gap-2 mt-6 px-6 py-3 bg-gradient-to-r from-brand-600 to-violet-600 text-white rounded-xl text-sm font-semibold shadow-glow-brand hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5"
                            >
                                <Handshake size={16} />
                                View My Matches
                            </Link>
                        </div>
                    </div>
                )}
            </div>
        </AuthenticatedLayout>
    );
}
