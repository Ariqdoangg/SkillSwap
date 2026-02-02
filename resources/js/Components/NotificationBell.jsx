import { useState, useEffect, useRef } from 'react';
import { Link } from '@inertiajs/react';

export default function NotificationBell() {
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const fetchNotifications = async () => {
        try {
            const response = await fetch('/api/notifications');
            const data = await response.json();
            setNotifications(data.notifications || []);
            setUnreadCount(data.unread_count || 0);
        } catch (error) {
            console.error('Failed to fetch notifications:', error);
        }
    };

    useEffect(() => {
        fetchNotifications();
        const interval = setInterval(fetchNotifications, 30000); // Refresh every 30s
        return () => clearInterval(interval);
    }, []);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const formatTime = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diff = Math.floor((now - date) / 1000);

        if (diff < 60) return 'Just now';
        if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
        if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
        return `${Math.floor(diff / 86400)}d ago`;
    };

    const getIcon = (type) => {
        switch (type) {
            case 'match_request': return '🤝';
            case 'new_message': return '💬';
            case 'session_reminder': return '📅';
            default: return '🔔';
        }
    };

    return (
        <div className="relative" ref={dropdownRef}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition"
            >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                </svg>
                {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center animate-pulse">
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                )}
            </button>

            {isOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden z-50">
                    <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-4 py-3">
                        <h3 className="text-white font-semibold">Notifications</h3>
                        <p className="text-indigo-100 text-xs">{unreadCount} unread</p>
                    </div>

                    <div className="max-h-80 overflow-y-auto">
                        {notifications.length === 0 ? (
                            <div className="p-6 text-center">
                                <div className="text-4xl mb-2">🔔</div>
                                <p className="text-gray-500 text-sm">No notifications yet</p>
                            </div>
                        ) : (
                            notifications.map((notif) => (
                                <Link
                                    key={notif.id}
                                    href={notif.link}
                                    className="block px-4 py-3 hover:bg-gray-50 border-b border-gray-50 transition"
                                    onClick={() => setIsOpen(false)}
                                >
                                    <div className="flex items-start">
                                        <div className="w-10 h-10 bg-indigo-100 rounded-xl flex items-center justify-center mr-3 flex-shrink-0">
                                            <span className="text-lg">{getIcon(notif.type)}</span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="text-sm font-medium text-gray-800 truncate">{notif.title}</p>
                                            <p className="text-xs text-gray-500 truncate">{notif.message}</p>
                                            <p className="text-xs text-indigo-500 mt-1">{formatTime(notif.created_at)}</p>
                                        </div>
                                        {!notif.read && (
                                            <div className="w-2 h-2 bg-indigo-500 rounded-full ml-2 mt-2"></div>
                                        )}
                                    </div>
                                </Link>
                            ))
                        )}
                    </div>

                    <div className="bg-gray-50 px-4 py-2 border-t">
                        <Link
                            href={route('matches.index')}
                            className="text-indigo-600 text-sm font-medium hover:text-indigo-800"
                            onClick={() => setIsOpen(false)}
                        >
                            View all activity →
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
