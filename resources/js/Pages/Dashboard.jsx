import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function Dashboard({ auth, stats, teachingSkills, learningSkills, pendingMatches }) {
    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div className="flex items-center justify-between">
                    <div>
                        <h2 className="font-bold text-2xl text-gray-800 leading-tight">
                            Welcome back, {auth.user.name.split(' ')[0]}! 👋
                        </h2>
                        <p className="text-gray-500 text-sm mt-1">Here's what's happening with your skill exchanges</p>
                    </div>
                </div>
            }
        >
            <Head title="Dashboard" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                        <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg shadow-indigo-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-indigo-100 text-sm font-medium">Credits</p>
                                    <p className="text-4xl font-bold mt-1">{auth.user.credits || 5}</p>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <span className="text-2xl">💎</span>
                                </div>
                            </div>
                            <p className="text-indigo-200 text-xs mt-3">Available for learning</p>
                        </div>

                        <div className="bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl p-6 text-white shadow-lg shadow-emerald-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-emerald-100 text-sm font-medium">Teaching</p>
                                    <p className="text-4xl font-bold mt-1">{stats?.teachingCount || 0}</p>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <span className="text-2xl">🎓</span>
                                </div>
                            </div>
                            <p className="text-emerald-200 text-xs mt-3">Skills you can teach</p>
                        </div>

                        <div className="bg-gradient-to-br from-blue-500 to-cyan-600 rounded-2xl p-6 text-white shadow-lg shadow-blue-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-blue-100 text-sm font-medium">Learning</p>
                                    <p className="text-4xl font-bold mt-1">{stats?.learningCount || 0}</p>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <span className="text-2xl">📚</span>
                                </div>
                            </div>
                            <p className="text-blue-200 text-xs mt-3">Skills you want to learn</p>
                        </div>

                        <div className="bg-gradient-to-br from-orange-500 to-pink-600 rounded-2xl p-6 text-white shadow-lg shadow-orange-200">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-orange-100 text-sm font-medium">Pending</p>
                                    <p className="text-4xl font-bold mt-1">{stats?.pendingCount || 0}</p>
                                </div>
                                <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
                                    <span className="text-2xl">⏳</span>
                                </div>
                            </div>
                            <p className="text-orange-200 text-xs mt-3">Requests awaiting</p>
                        </div>
                    </div>

                    <div className="grid lg:grid-cols-3 gap-6">
                        {/* Quick Actions */}
                        <div className="lg:col-span-1">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                                    <span className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center mr-3">⚡</span>
                                    Quick Actions
                                </h3>
                                <div className="space-y-3">
                                    <Link
                                        href={route('my-skills.index')}
                                        className="flex items-center p-4 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-xl hover:from-indigo-100 hover:to-purple-100 transition group"
                                    >
                                        <div className="w-10 h-10 bg-indigo-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition">
                                            <span className="text-white">📝</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-800">Manage Skills</p>
                                            <p className="text-xs text-gray-500">Add or update your skills</p>
                                        </div>
                                    </Link>

                                    <Link
                                        href={route('matches.find')}
                                        className="flex items-center p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl hover:from-emerald-100 hover:to-teal-100 transition group"
                                    >
                                        <div className="w-10 h-10 bg-emerald-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition">
                                            <span className="text-white">🔍</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-800">Find Partners</p>
                                            <p className="text-xs text-gray-500">Discover skill matches</p>
                                        </div>
                                    </Link>

                                    <Link
                                        href={route('matches.index')}
                                        className="flex items-center p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl hover:from-blue-100 hover:to-cyan-100 transition group"
                                    >
                                        <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition">
                                            <span className="text-white">🤝</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-800">View Matches</p>
                                            <p className="text-xs text-gray-500">Check your connections</p>
                                        </div>
                                    </Link>

                                    <Link
                                        href={route('sessions.index')}
                                        className="flex items-center p-4 bg-gradient-to-r from-orange-50 to-pink-50 rounded-xl hover:from-orange-100 hover:to-pink-100 transition group"
                                    >
                                        <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center mr-4 group-hover:scale-110 transition">
                                            <span className="text-white">📅</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-800">My Sessions</p>
                                            <p className="text-xs text-gray-500">Scheduled learning times</p>
                                        </div>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* My Skills Overview */}
                        <div className="lg:col-span-2">
                            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 h-full">
                                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
                                    <span className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">🎯</span>
                                    My Skills Overview
                                </h3>

                                <div className="grid md:grid-cols-2 gap-6">
                                    {/* Teaching Skills */}
                                    <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-5 border border-emerald-100">
                                        <div className="flex items-center mb-4">
                                            <div className="w-8 h-8 bg-emerald-500 rounded-lg flex items-center justify-center mr-3">
                                                <span className="text-white text-sm">🎓</span>
                                            </div>
                                            <h4 className="font-semibold text-emerald-800">I Can Teach</h4>
                                        </div>
                                        {teachingSkills && teachingSkills.length > 0 ? (
                                            <div className="space-y-2">
                                                {teachingSkills.map((us) => (
                                                    <div key={us.id} className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
                                                        <span className="mr-2">{us.skill?.icon}</span>
                                                        <span className="font-medium text-gray-700">{us.skill?.name}</span>
                                                        <span className="ml-auto text-xs bg-emerald-100 text-emerald-700 px-2 py-1 rounded-full">
                                                            {us.level}
                                                        </span>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-4">
                                                <p className="text-emerald-600 text-sm">No teaching skills yet</p>
                                                <Link href={route('my-skills.index')} className="text-emerald-700 text-xs underline">
                                                    Add your first skill
                                                </Link>
                                            </div>
                                        )}
                                    </div>

                                    {/* Learning Skills */}
                                    <div className="bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl p-5 border border-blue-100">
                                        <div className="flex items-center mb-4">
                                            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center mr-3">
                                                <span className="text-white text-sm">📚</span>
                                            </div>
                                            <h4 className="font-semibold text-blue-800">I Want to Learn</h4>
                                        </div>
                                        {learningSkills && learningSkills.length > 0 ? (
                                            <div className="space-y-2">
                                                {learningSkills.map((us) => (
                                                    <div key={us.id} className="flex items-center bg-white rounded-lg px-3 py-2 shadow-sm">
                                                        <span className="mr-2">{us.skill?.icon}</span>
                                                        <span className="font-medium text-gray-700">{us.skill?.name}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        ) : (
                                            <div className="text-center py-4">
                                                <p className="text-blue-600 text-sm">No learning goals yet</p>
                                                <Link href={route('my-skills.index')} className="text-blue-700 text-xs underline">
                                                    Add what you want to learn
                                                </Link>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                {/* Rating Display */}
                                <div className="mt-6 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-100">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center">
                                            <div className="w-10 h-10 bg-yellow-400 rounded-lg flex items-center justify-center mr-3">
                                                <span className="text-white">⭐</span>
                                            </div>
                                            <div>
                                                <p className="font-semibold text-gray-800">Your Rating</p>
                                                <p className="text-xs text-gray-500">Based on session reviews</p>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-2xl font-bold text-yellow-600">
                                                {auth.user.rating ? Number(auth.user.rating).toFixed(1) : '0.0'}
                                            </p>
                                            <p className="text-yellow-500 text-sm">
                                                {'★'.repeat(Math.round(auth.user.rating || 0))}
                                                {'☆'.repeat(5 - Math.round(auth.user.rating || 0))}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
