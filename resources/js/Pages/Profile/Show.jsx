import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function ProfileShow({ auth, profileUser, reviews, stats }) {
    const isOwnProfile = auth.user.id === profileUser.id;
    const rating = Number(stats.rating) || 0;
    const reviewCount = stats.reviewCount || 0;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">User Profile</h2>}
        >
            <Head title={`${profileUser.name} - Profile`} />

            <div className="py-12">
                <div className="max-w-5xl mx-auto sm:px-6 lg:px-8">
                    {/* Profile Header */}
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-8 mb-6">
                        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                            {/* Avatar */}
                            <div className="w-32 h-32 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white text-5xl font-bold shadow-lg">
                                {profileUser.avatar ? (
                                    <img src={profileUser.avatar} alt={profileUser.name} className="w-full h-full rounded-full object-cover" />
                                ) : (
                                    profileUser.name.charAt(0).toUpperCase()
                                )}
                            </div>

                            {/* Info */}
                            <div className="flex-1 text-center md:text-left">
                                <h1 className="text-3xl font-bold text-gray-900">{profileUser.name}</h1>
                                {profileUser.location && (
                                    <p className="text-gray-500 mt-1">📍 {profileUser.location}</p>
                                )}
                                {profileUser.bio && (
                                    <p className="text-gray-600 mt-3">{profileUser.bio}</p>
                                )}

                                {/* Rating */}
                                <div className="flex items-center justify-center md:justify-start mt-4 gap-2">
                                    <div className="text-yellow-500 text-xl">
                                        {'★'.repeat(Math.round(rating))}
                                        {'☆'.repeat(5 - Math.round(rating))}
                                    </div>
                                    <span className="text-gray-600">
                                        {rating.toFixed(1)} ({reviewCount} reviews)
                                    </span>
                                </div>

                                {/* Credits Badge */}
                                <div className="mt-4 inline-block bg-indigo-100 text-indigo-700 px-4 py-2 rounded-full font-semibold">
                                    {profileUser.credits || 0} Credits
                                </div>
                            </div>

                            {/* Actions */}
                            {isOwnProfile ? (
                                <Link
                                    href={route('profile.edit')}
                                    className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-200 transition"
                                >
                                    Edit Profile
                                </Link>
                            ) : (
                                <Link
                                    href={route('matches.find')}
                                    className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
                                >
                                    Request Swap
                                </Link>
                            )}
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                            <div className="text-3xl font-bold text-indigo-600">{stats.teachingSkills || 0}</div>
                            <div className="text-gray-500 text-sm">Teaching</div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                            <div className="text-3xl font-bold text-blue-600">{stats.learningSkills || 0}</div>
                            <div className="text-gray-500 text-sm">Learning</div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                            <div className="text-3xl font-bold text-green-600">{stats.completedSessions || 0}</div>
                            <div className="text-gray-500 text-sm">Sessions</div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                            <div className="text-3xl font-bold text-purple-600">{reviewCount}</div>
                            <div className="text-gray-500 text-sm">Reviews</div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Skills */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Skills</h3>
                            
                            {profileUser.teaching_skills && profileUser.teaching_skills.length > 0 && (
                                <div className="mb-4">
                                    <h4 className="text-sm font-medium text-green-700 mb-2">Can Teach:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {profileUser.teaching_skills.map((us) => (
                                            <span key={us.id} className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                                                {us.skill.icon} {us.skill.name}
                                                <span className="ml-1 text-xs opacity-75">({us.level})</span>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {profileUser.learning_skills && profileUser.learning_skills.length > 0 && (
                                <div>
                                    <h4 className="text-sm font-medium text-blue-700 mb-2">Wants to Learn:</h4>
                                    <div className="flex flex-wrap gap-2">
                                        {profileUser.learning_skills.map((us) => (
                                            <span key={us.id} className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                                                {us.skill.icon} {us.skill.name}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {(!profileUser.teaching_skills || profileUser.teaching_skills.length === 0) && 
                             (!profileUser.learning_skills || profileUser.learning_skills.length === 0) && (
                                <p className="text-gray-500">No skills added yet.</p>
                            )}
                        </div>

                        {/* Reviews */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-4">Recent Reviews</h3>
                            
                            {reviews.length === 0 ? (
                                <p className="text-gray-500">No reviews yet.</p>
                            ) : (
                                <div className="space-y-4">
                                    {reviews.map((review) => (
                                        <div key={review.id} className="border-b pb-4 last:border-b-0">
                                            <div className="flex items-center justify-between mb-2">
                                                <Link 
                                                    href={route('users.show', review.reviewer.id)}
                                                    className="font-medium text-gray-800 hover:text-indigo-600"
                                                >
                                                    {review.reviewer.name}
                                                </Link>
                                                <div className="text-yellow-500 text-sm">
                                                    {'★'.repeat(review.rating)}
                                                    {'☆'.repeat(5 - review.rating)}
                                                </div>
                                            </div>
                                            {review.comment && (
                                                <p className="text-gray-600 text-sm">{review.comment}</p>
                                            )}
                                            <p className="text-xs text-gray-400 mt-1">
                                                {new Date(review.created_at).toLocaleDateString()}
                                            </p>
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
