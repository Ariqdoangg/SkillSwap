import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link } from '@inertiajs/react';

export default function Dashboard({ teachingSkills, learningSkills, pendingMatches, acceptedMatches, credits }) {
    return (
        <AuthenticatedLayout
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Dashboard</h2>}
        >
            <Head title="Dashboard" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="text-gray-500 text-sm">Credits</div>
                            <div className="text-3xl font-bold text-indigo-600">{credits}</div>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="text-gray-500 text-sm">Skills I Teach</div>
                            <div className="text-3xl font-bold text-green-600">{teachingSkills.length}</div>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="text-gray-500 text-sm">Skills I'm Learning</div>
                            <div className="text-3xl font-bold text-blue-600">{learningSkills.length}</div>
                        </div>
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="text-gray-500 text-sm">Pending Requests</div>
                            <div className="text-3xl font-bold text-orange-600">{pendingMatches}</div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
                            <div className="space-y-3">
                                <Link
                                    href={route('my-skills.index')}
                                    className="block w-full text-center bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition"
                                >
                                    Manage My Skills
                                </Link>
                                <Link
                                    href={route('matches.find')}
                                    className="block w-full text-center bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition"
                                >
                                    Find Skill Partners
                                </Link>
                                <Link
                                    href={route('matches.index')}
                                    className="block w-full text-center bg-blue-600 text-white py-2 px-4 rounded-lg hover:bg-blue-700 transition"
                                >
                                    View My Matches
                                </Link>
                            </div>
                        </div>

                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold mb-4">My Skills Overview</h3>

                            {teachingSkills.length === 0 && learningSkills.length === 0 ? (
                                <p className="text-gray-500">
                                    You haven't added any skills yet.{' '}
                                    <Link href={route('my-skills.index')} className="text-indigo-600 hover:underline">
                                        Add your first skill!
                                    </Link>
                                </p>
                            ) : (
                                <div className="space-y-4">
                                    {teachingSkills.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-500 mb-2">I Can Teach:</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {teachingSkills.map((us) => (
                                                    <span key={us.id} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                                                        {us.skill.icon} {us.skill.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                    {learningSkills.length > 0 && (
                                        <div>
                                            <h4 className="text-sm font-medium text-gray-500 mb-2">I Want to Learn:</h4>
                                            <div className="flex flex-wrap gap-2">
                                                {learningSkills.map((us) => (
                                                    <span key={us.id} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                                        {us.skill.icon} {us.skill.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
