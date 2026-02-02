import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';
import {
    Gem, GraduationCap, BookOpen, Clock,
    Sparkles, Search, Handshake, Star,
    ArrowRight, TrendingUp
} from 'lucide-react';

const statCards = [
    {
        label: 'Credits',
        sub: 'Available for learning',
        icon: Gem,
        gradient: 'from-violet-500 to-purple-600',
        glow: 'shadow-[0_4px_14px_rgba(139,92,246,0.3)]',
        key: 'credits',
    },
    {
        label: 'Teaching',
        sub: 'Skills you can teach',
        icon: GraduationCap,
        gradient: 'from-emerald-500 to-teal-500',
        glow: 'shadow-[0_4px_14px_rgba(16,185,129,0.3)]',
        key: 'teaching',
    },
    {
        label: 'Learning',
        sub: 'Skills you want to learn',
        icon: BookOpen,
        gradient: 'from-blue-500 to-cyan-500',
        glow: 'shadow-[0_4px_14px_rgba(59,130,246,0.3)]',
        key: 'learning',
    },
    {
        label: 'Pending',
        sub: 'Requests awaiting',
        icon: Clock,
        gradient: 'from-orange-500 to-rose-500',
        glow: 'shadow-[0_4px_14px_rgba(249,115,22,0.3)]',
        key: 'pending',
    },
];

const quickActions = [
    {
        title: 'Manage Skills',
        sub: 'Add or update your skills',
        icon: Sparkles,
        route: 'skills.index',
        color: 'bg-brand-50 text-brand-600',
        iconBg: 'bg-brand-100',
    },
    {
        title: 'Find Partners',
        sub: 'Discover skill matches',
        icon: Search,
        route: 'matches.index',
        color: 'bg-accent-50 text-accent-600',
        iconBg: 'bg-accent-100',
    },
    {
        title: 'View Matches',
        sub: 'Check your connections',
        icon: Handshake,
        route: 'matches.index',
        color: 'bg-violet-50 text-violet-600',
        iconBg: 'bg-violet-100',
    },
];

export default function Dashboard({ stats, teachSkills = [], learnSkills = [], rating = 0 }) {
    return (
        <AuthenticatedLayout>
            <Head title="Dashboard" />

            <div className="space-y-8 animate-fade-in">
                {/* ─── Header ─── */}
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">
                        Welcome back! 👋
                    </h1>
                    <p className="text-neutral-500 mt-1">
                        Here's what's happening with your skill exchanges
                    </p>
                </div>

                {/* ─── Stat Cards ─── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {statCards.map((card, i) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={card.key}
                                className={`
                                    relative overflow-hidden rounded-2xl bg-gradient-to-br ${card.gradient}
                                    p-5 text-white ${card.glow}
                                    transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
                                `}
                                style={{ animationDelay: `${i * 80}ms` }}
                            >
                                <div className="flex items-start justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-white/80">{card.label}</p>
                                        <p className="text-3xl font-bold mt-1">{stats?.[card.key] ?? 0}</p>
                                        <p className="text-xs text-white/60 mt-1">{card.sub}</p>
                                    </div>
                                    <div className="p-2.5 bg-white/15 rounded-xl backdrop-blur-sm">
                                        <Icon size={22} />
                                    </div>
                                </div>
                                {/* Decorative circle */}
                                <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/5 rounded-full" />
                            </div>
                        );
                    })}
                </div>

                {/* ─── Quick Actions + Skills Overview ─── */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                    {/* Quick Actions */}
                    <div className="lg:col-span-2 bg-white rounded-2xl border border-neutral-200/60 shadow-card p-6">
                        <div className="flex items-center gap-2 mb-5">
                            <div className="p-1.5 bg-amber-100 rounded-lg">
                                <TrendingUp size={16} className="text-amber-600" />
                            </div>
                            <h2 className="text-lg font-semibold text-neutral-900">Quick Actions</h2>
                        </div>

                        <div className="space-y-3">
                            {quickActions.map((action) => {
                                const Icon = action.icon;
                                return (
                                    <Link
                                        key={action.title}
                                        href={route(action.route)}
                                        className="flex items-center gap-4 p-3.5 rounded-xl border border-neutral-100 hover:border-brand-200 hover:bg-brand-50/30 transition-all duration-200 group"
                                    >
                                        <div className={`p-2.5 rounded-xl ${action.iconBg}`}>
                                            <Icon size={18} className={action.color.split(' ')[1]} />
                                        </div>
                                        <div className="flex-1">
                                            <p className="text-sm font-semibold text-neutral-800">{action.title}</p>
                                            <p className="text-xs text-neutral-400">{action.sub}</p>
                                        </div>
                                        <ArrowRight size={16} className="text-neutral-300 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all" />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>

                    {/* Skills Overview */}
                    <div className="lg:col-span-3 bg-white rounded-2xl border border-neutral-200/60 shadow-card p-6">
                        <div className="flex items-center gap-2 mb-5">
                            <div className="p-1.5 bg-brand-100 rounded-lg">
                                <Sparkles size={16} className="text-brand-600" />
                            </div>
                            <h2 className="text-lg font-semibold text-neutral-900">My Skills Overview</h2>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            {/* I Can Teach */}
                            <div className="rounded-xl bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-100 p-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <GraduationCap size={16} className="text-emerald-600" />
                                    <h3 className="text-sm font-semibold text-emerald-800">I Can Teach</h3>
                                </div>
                                {teachSkills.length > 0 ? (
                                    <div className="space-y-2">
                                        {teachSkills.map((skill, i) => (
                                            <div key={i} className="flex items-center justify-between bg-white/70 rounded-lg px-3 py-2">
                                                <span className="text-sm text-neutral-700">{skill.name}</span>
                                                {skill.level && (
                                                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-medium">
                                                        {skill.level}
                                                    </span>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-emerald-500">No skills added yet</p>
                                )}
                            </div>

                            {/* I Want to Learn */}
                            <div className="rounded-xl bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-100 p-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <BookOpen size={16} className="text-violet-600" />
                                    <h3 className="text-sm font-semibold text-violet-800">I Want to Learn</h3>
                                </div>
                                {learnSkills.length > 0 ? (
                                    <div className="space-y-2">
                                        {learnSkills.map((skill, i) => (
                                            <div key={i} className="flex items-center bg-white/70 rounded-lg px-3 py-2">
                                                <span className="text-sm text-neutral-700">{skill.name}</span>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <p className="text-xs text-violet-500">No skills added yet</p>
                                )}
                            </div>
                        </div>

                        {/* Rating */}
                        <div className="mt-4 flex items-center justify-between bg-amber-50/60 border border-amber-100 rounded-xl px-4 py-3">
                            <div className="flex items-center gap-2">
                                <Star size={16} className="text-amber-500 fill-amber-500" />
                                <span className="text-sm font-medium text-neutral-700">Your Rating</span>
                                <span className="text-xs text-neutral-400">Based on session reviews</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <span className="text-xl font-bold text-amber-600">{rating?.toFixed(1) ?? '0.0'}</span>
                                <div className="flex gap-0.5">
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star
                                            key={s}
                                            size={12}
                                            className={s <= Math.round(rating ?? 0) ? 'text-amber-400 fill-amber-400' : 'text-neutral-300'}
                                        />
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
