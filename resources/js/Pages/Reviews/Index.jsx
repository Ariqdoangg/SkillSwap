import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function ReviewsIndex({ auth, receivedReviews = [], givenReviews = [] }) {
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-MY', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    const rating = Number(auth.user.rating) || 0;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">My Reviews</h2>}
        >
            <Head title="My Reviews" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Stats */}
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                            <div className="text-3xl font-bold text-yellow-500">
                                {rating.toFixed(1)}
                            </div>
                            <div className="text-gray-500 text-sm">Average Rating</div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                            <div className="text-3xl font-bold text-indigo-600">{receivedReviews.length}</div>
                            <div className="text-gray-500 text-sm">Reviews Received</div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                            <div className="text-3xl font-bold text-green-600">{givenReviews.length}</div>
                            <div className="text-gray-500 text-sm">Reviews Given</div>
                        </div>
                        <div className="bg-white rounded-lg shadow-sm p-6 text-center">
                            <div className="text-3xl font-bold text-purple-600">
                                {receivedReviews.filter(r => r.rating === 5).length}
                            </div>
                            <div className="text-gray-500 text-sm">5-Star Reviews</div>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Received Reviews */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-indigo-700 mb-4">
                                Reviews I Received ({receivedReviews.length})
                            </h3>

                            {receivedReviews.length === 0 ? (
                                <div className="text-center text-gray-500 py-8">
                                    <div className="text-4xl mb-2">⭐</div>
                                    <p>No reviews received yet.</p>
                                    <p className="text-sm">Complete sessions to get reviews!</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {receivedReviews.map((review) => (
                                        <div key={review.id} className="border rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <Link
                                                    href={route('users.show', review.reviewer.id)}
                                                    className="font-medium text-gray-800 hover:text-indigo-600"
                                                >
                                                    {review.reviewer.name}
                                                </Link>
                                                <div className="text-yellow-500">
                                                    {'★'.repeat(review.rating)}
                                                    {'☆'.repeat(5 - review.rating)}
                                                </div>
                                            </div>
                                            {review.comment && (
                                                <p className="text-gray-600 text-sm mb-2">{review.comment}</p>
                                            )}
                                            <div className="flex items-center justify-between text-xs text-gray-400">
                                                <span>
                                                    {review.session?.match?.offered_skill?.name || 'Skill'} / {review.session?.match?.wanted_skill?.name || 'Skill'}
                                                </span>
                                                <span>{formatDate(review.created_at)}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Given Reviews */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <h3 className="text-lg font-semibold text-green-700 mb-4">
                                Reviews I Gave ({givenReviews.length})
                            </h3>

                            {givenReviews.length === 0 ? (
                                <div className="text-center text-gray-500 py-8">
                                    <div className="text-4xl mb-2">✍️</div>
                                    <p>No reviews given yet.</p>
                                    <p className="text-sm">Review your partners after sessions!</p>
                                </div>
                            ) : (
                                <div className="space-y-4">
                                    {givenReviews.map((review) => (
                                        <div key={review.id} className="border rounded-lg p-4">
                                            <div className="flex items-center justify-between mb-2">
                                                <Link
                                                    href={route('users.show', review.reviewee.id)}
                                                    className="font-medium text-gray-800 hover:text-indigo-600"
                                                >
                                                    {review.reviewee.name}
                                                </Link>
                                                <div className="text-yellow-500">
                                                    {'★'.repeat(review.rating)}
                                                    {'☆'.repeat(5 - review.rating)}
                                                </div>
                                            </div>
                                            {review.comment && (
                                                <p className="text-gray-600 text-sm mb-2">{review.comment}</p>
                                            )}
                                            <div className="flex items-center justify-between text-xs text-gray-400">
                                                <span>
                                                    {review.session?.match?.offered_skill?.name || 'Skill'} / {review.session?.match?.wanted_skill?.name || 'Skill'}
                                                </span>
                                                <span>{formatDate(review.created_at)}</span>
                                            </div>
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
