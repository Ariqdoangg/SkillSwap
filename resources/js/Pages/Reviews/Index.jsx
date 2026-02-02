import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import { Star, TrendingUp, MessageSquare, Award, ThumbsUp } from 'lucide-react';

const reviewStats = [
    { label: 'Average Rating', key: 'averageRating', icon: Star, gradient: 'from-amber-500 to-orange-500', format: (v) => v?.toFixed(1) || '0.0' },
    { label: 'Reviews Received', key: 'received', icon: MessageSquare, gradient: 'from-blue-500 to-cyan-500', format: (v) => v || 0 },
    { label: 'Reviews Given', key: 'given', icon: ThumbsUp, gradient: 'from-emerald-500 to-teal-500', format: (v) => v || 0 },
    { label: '5-Star Reviews', key: 'fiveStar', icon: Award, gradient: 'from-violet-500 to-purple-600', format: (v) => v || 0 },
];

function ReviewCard({ review }) {
    return (
        <div className="bg-white rounded-xl border border-neutral-200/60 p-5 hover:shadow-soft transition-all duration-300">
            <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 gradient-brand rounded-full flex items-center justify-center text-white font-semibold text-xs">
                        {review.user?.name?.charAt(0)?.toUpperCase() || '?'}
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-neutral-900">{review.user?.name}</p>
                        <p className="text-xs text-neutral-400">{review.created_at || review.date}</p>
                    </div>
                </div>
                <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                            key={s}
                            size={14}
                            className={s <= review.rating ? 'text-amber-400 fill-amber-400' : 'text-neutral-200'}
                        />
                    ))}
                </div>
            </div>
            {review.comment && (
                <p className="text-sm text-neutral-600 leading-relaxed">{review.comment}</p>
            )}
        </div>
    );
}

export default function Index({ stats = {}, reviewsReceived = [], reviewsGiven = [] }) {
    return (
        <AuthenticatedLayout>
            <Head title="Reviews" />

            <div className="space-y-8 animate-fade-in">
                {/* Header */}
                <div>
                    <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">My Reviews</h1>
                    <p className="text-neutral-500 mt-1">Track your reputation and feedback</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    {reviewStats.map((stat) => {
                        const Icon = stat.icon;
                        return (
                            <div key={stat.key} className="bg-white rounded-2xl border border-neutral-200/60 shadow-card p-5 text-center hover:shadow-soft transition-all duration-300">
                                <div className={`w-10 h-10 mx-auto mb-3 bg-gradient-to-br ${stat.gradient} rounded-xl flex items-center justify-center`}>
                                    <Icon size={18} className="text-white" />
                                </div>
                                <p className="text-2xl font-bold text-neutral-900">{stat.format(stats[stat.key])}</p>
                                <p className="text-xs text-neutral-400 mt-1">{stat.label}</p>
                            </div>
                        );
                    })}
                </div>

                {/* Reviews Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Received */}
                    <div className="bg-white rounded-2xl border border-neutral-200/60 shadow-card p-6">
                        <div className="flex items-center gap-2 mb-5">
                            <div className="p-1.5 bg-blue-100 rounded-lg">
                                <MessageSquare size={16} className="text-blue-600" />
                            </div>
                            <h2 className="text-lg font-semibold text-neutral-900">
                                Reviews I Received ({reviewsReceived.length})
                            </h2>
                        </div>

                        {reviewsReceived.length > 0 ? (
                            <div className="space-y-3">
                                {reviewsReceived.map((review) => (
                                    <ReviewCard key={review.id} review={review} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10">
                                <Star size={36} className="mx-auto text-amber-300 mb-3" />
                                <p className="text-sm font-medium text-neutral-500">No reviews received yet.</p>
                                <p className="text-xs text-neutral-400 mt-1">Complete sessions to get reviews!</p>
                            </div>
                        )}
                    </div>

                    {/* Given */}
                    <div className="bg-white rounded-2xl border border-neutral-200/60 shadow-card p-6">
                        <div className="flex items-center gap-2 mb-5">
                            <div className="p-1.5 bg-emerald-100 rounded-lg">
                                <ThumbsUp size={16} className="text-emerald-600" />
                            </div>
                            <h2 className="text-lg font-semibold text-neutral-900">
                                Reviews I Gave ({reviewsGiven.length})
                            </h2>
                        </div>

                        {reviewsGiven.length > 0 ? (
                            <div className="space-y-3">
                                {reviewsGiven.map((review) => (
                                    <ReviewCard key={review.id} review={review} />
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-10">
                                <ThumbsUp size={36} className="mx-auto text-emerald-300 mb-3" />
                                <p className="text-sm font-medium text-neutral-500">No reviews given yet.</p>
                                <p className="text-xs text-neutral-400 mt-1">Review your partners after sessions!</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
