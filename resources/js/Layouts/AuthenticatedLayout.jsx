import { useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import {
    LayoutDashboard, Sparkles, Handshake, CalendarDays, Star,
    Bell, ChevronDown, LogOut, User, Menu, X
} from 'lucide-react';

const navItems = [
    { name: 'Dashboard', route: 'dashboard', icon: LayoutDashboard },
    { name: 'My Skills', route: 'skills.index', icon: Sparkles },
    { name: 'Matches', route: 'matches.index', icon: Handshake },
    { name: 'Sessions', route: 'sessions.index', icon: CalendarDays },
    { name: 'Reviews', route: 'reviews.index', icon: Star },
];

export default function AuthenticatedLayout({ children }) {
    const { auth } = usePage().props;
    const [showDropdown, setShowDropdown] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const currentRoute = route().current();

    return (
        <div className="min-h-screen bg-surface-50">
            {/* ─── Navbar ─── */}
            <nav className="sticky top-0 z-50 glass border-b border-neutral-200/60">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16">
                        {/* Logo */}
                        <Link href={route('dashboard')} className="flex items-center gap-2.5 group">
                            <div className="w-9 h-9 gradient-brand rounded-xl flex items-center justify-center shadow-glow-brand transition-all duration-300 group-hover:scale-105">
                                <span className="text-white font-bold text-sm">S</span>
                            </div>
                            <span className="text-lg font-bold text-neutral-900 tracking-tight">
                                SkillSwap
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center gap-1">
                            {navItems.map((item) => {
                                const isActive = currentRoute === item.route;
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.route}
                                        href={route(item.route)}
                                        className={`
                                            flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm font-medium
                                            transition-all duration-200
                                            ${isActive
                                                ? 'bg-brand-50 text-brand-600 shadow-sm'
                                                : 'text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100'
                                            }
                                        `}
                                    >
                                        <Icon size={16} strokeWidth={isActive ? 2.5 : 2} />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </div>

                        {/* Right Side */}
                        <div className="flex items-center gap-3">
                            {/* Notification */}
                            <button className="relative p-2 rounded-xl text-neutral-400 hover:text-neutral-600 hover:bg-neutral-100 transition-all duration-200">
                                <Bell size={20} />
                            </button>

                            {/* User Dropdown */}
                            <div className="relative">
                                <button
                                    onClick={() => setShowDropdown(!showDropdown)}
                                    className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-xl hover:bg-neutral-100 transition-all duration-200"
                                >
                                    <div className="w-8 h-8 gradient-brand rounded-full flex items-center justify-center">
                                        <span className="text-white text-xs font-semibold">
                                            {auth.user.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <span className="hidden sm:block text-sm font-medium text-neutral-700">
                                        {auth.user.name}
                                    </span>
                                    <ChevronDown size={14} className={`text-neutral-400 transition-transform duration-200 ${showDropdown ? 'rotate-180' : ''}`} />
                                </button>

                                {showDropdown && (
                                    <>
                                        <div className="fixed inset-0 z-40" onClick={() => setShowDropdown(false)} />
                                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-2xl shadow-elevated border border-neutral-200/60 py-2 z-50 animate-scale-in origin-top-right">
                                            <div className="px-4 py-2.5 border-b border-neutral-100">
                                                <p className="text-sm font-semibold text-neutral-900">{auth.user.name}</p>
                                                <p className="text-xs text-neutral-400 mt-0.5">{auth.user.email}</p>
                                            </div>
                                            <Link
                                                href={route('profile.edit')}
                                                className="flex items-center gap-2.5 px-4 py-2.5 text-sm text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900 transition-colors"
                                            >
                                                <User size={15} />
                                                Profile Settings
                                            </Link>
                                            <Link
                                                href={route('logout')}
                                                method="post"
                                                as="button"
                                                className="flex items-center gap-2.5 w-full px-4 py-2.5 text-sm text-danger-500 hover:bg-danger-50 transition-colors"
                                            >
                                                <LogOut size={15} />
                                                Sign Out
                                            </Link>
                                        </div>
                                    </>
                                )}
                            </div>

                            {/* Mobile Toggle */}
                            <button
                                onClick={() => setMobileOpen(!mobileOpen)}
                                className="md:hidden p-2 rounded-xl text-neutral-400 hover:bg-neutral-100"
                            >
                                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Nav */}
                {mobileOpen && (
                    <div className="md:hidden border-t border-neutral-200/60 bg-white animate-slide-up">
                        <div className="px-4 py-3 space-y-1">
                            {navItems.map((item) => {
                                const isActive = currentRoute === item.route;
                                const Icon = item.icon;
                                return (
                                    <Link
                                        key={item.route}
                                        href={route(item.route)}
                                        onClick={() => setMobileOpen(false)}
                                        className={`
                                            flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all
                                            ${isActive
                                                ? 'bg-brand-50 text-brand-600'
                                                : 'text-neutral-500 hover:bg-neutral-50'
                                            }
                                        `}
                                    >
                                        <Icon size={18} />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                )}
            </nav>

            {/* ─── Main Content ─── */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
}
