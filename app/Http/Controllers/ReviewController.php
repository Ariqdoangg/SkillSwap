<?php

namespace App\Http\Controllers;

use App\Models\Review;
use App\Models\SkillSession;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ReviewController extends Controller
{
    public function index(Request $request)
    {
        $reviews = Review::where('reviewee_id', $request->user()->id)
            ->with(['reviewer', 'session.match.offeredSkill', 'session.match.wantedSkill'])
            ->latest()
            ->get();

        $givenReviews = Review::where('reviewer_id', $request->user()->id)
            ->with(['reviewee', 'session.match.offeredSkill', 'session.match.wantedSkill'])
            ->latest()
            ->get();

        return Inertia::render('Reviews/Index', [
            'receivedReviews' => $reviews,
            'givenReviews' => $givenReviews,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'session_id' => 'required|exists:skill_sessions,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:500',
        ]);

        $session = SkillSession::findOrFail($request->session_id);
        $match = $session->match;
        $userId = $request->user()->id;

        // Check if user is part of this session
        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            abort(403);
        }

        // Determine reviewee (the other person)
        $revieweeId = $match->requester_id === $userId ? $match->receiver_id : $match->requester_id;

        // Check if already reviewed
        $exists = Review::where('session_id', $session->id)
            ->where('reviewer_id', $userId)
            ->exists();

        if ($exists) {
            return back()->withErrors(['rating' => 'You have already reviewed this session.']);
        }

        Review::create([
            'session_id' => $session->id,
            'reviewer_id' => $userId,
            'reviewee_id' => $revieweeId,
            'rating' => $request->rating,
            'comment' => $request->comment,
        ]);

        // Update reviewee's average rating
        $avgRating = Review::where('reviewee_id', $revieweeId)->avg('rating');
        User::where('id', $revieweeId)->update(['rating' => $avgRating]);

        return back()->with('success', 'Review submitted successfully!');
    }
}
