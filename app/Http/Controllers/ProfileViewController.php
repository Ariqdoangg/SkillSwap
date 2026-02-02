<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Review;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProfileViewController extends Controller
{
    public function show(User $user)
    {
        $user->load([
            'teachingSkills.skill',
            'learningSkills.skill',
        ]);

        // Get reviews received by this user
        $reviews = Review::where('reviewee_id', $user->id)
            ->with(['reviewer', 'session.match.offeredSkill', 'session.match.wantedSkill'])
            ->latest()
            ->take(10)
            ->get();

        // Calculate stats
        $completedSessions = $user->sentMatches()
            ->where('status', 'accepted')
            ->withCount(['sessions' => function ($query) {
                $query->where('status', 'completed');
            }])
            ->get()
            ->sum('sessions_count');

        $completedSessions += $user->receivedMatches()
            ->where('status', 'accepted')
            ->withCount(['sessions' => function ($query) {
                $query->where('status', 'completed');
            }])
            ->get()
            ->sum('sessions_count');

        return Inertia::render('Profile/Show', [
            'profileUser' => $user,
            'reviews' => $reviews,
            'stats' => [
                'completedSessions' => $completedSessions,
                'teachingSkills' => $user->teachingSkills->count(),
                'learningSkills' => $user->learningSkills->count(),
                'rating' => $user->rating,
                'reviewCount' => Review::where('reviewee_id', $user->id)->count(),
            ],
        ]);
    }
}
