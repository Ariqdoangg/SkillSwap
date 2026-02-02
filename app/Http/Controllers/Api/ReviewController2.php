<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Review;
use App\Models\SkillSession;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    public function index(Request $request)
    {
        $reviews = $request->user()->receivedReviews()->with(['reviewer', 'session'])->get();

        return response()->json([
            'reviews' => $reviews,
            'average_rating' => $reviews->avg('rating'),
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'session_id' => 'required|exists:skill_sessions,id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string',
        ]);

        $session = SkillSession::findOrFail($request->session_id);
        $match = $session->match;
        $userId = $request->user()->id;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($session->status !== 'completed') {
            return response()->json(['message' => 'Session must be completed first'], 422);
        }

        $revieweeId = $match->requester_id === $userId ? $match->receiver_id : $match->requester_id;

        $exists = Review::where('session_id', $session->id)
            ->where('reviewer_id', $userId)
            ->exists();

        if ($exists) {
            return response()->json(['message' => 'You already reviewed this session'], 422);
        }

        $review = Review::create([
            'session_id' => $session->id,
            'reviewer_id' => $userId,
            'reviewee_id' => $revieweeId,
            'rating' => $request->rating,
            'comment' => $request->comment,
        ]);

        // Update reviewee's average rating
        $reviewee = $review->reviewee;
        $avgRating = $reviewee->receivedReviews()->avg('rating');
        $reviewee->update(['rating' => $avgRating]);

        return response()->json([
            'message' => 'Review submitted successfully',
            'review' => $review,
        ], 201);
    }

    public function show(Review $review)
    {
        $review->load(['reviewer', 'reviewee', 'session']);

        return response()->json([
            'review' => $review,
        ]);
    }

    public function update(Request $request, Review $review)
    {
        if ($review->reviewer_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'rating' => 'sometimes|integer|min:1|max:5',
            'comment' => 'nullable|string',
        ]);

        $review->update($request->only(['rating', 'comment']));

        // Update reviewee's average rating
        $reviewee = $review->reviewee;
        $avgRating = $reviewee->receivedReviews()->avg('rating');
        $reviewee->update(['rating' => $avgRating]);

        return response()->json([
            'message' => 'Review updated successfully',
            'review' => $review,
        ]);
    }

    public function destroy(Request $request, Review $review)
    {
        if ($review->reviewer_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $revieweeId = $review->reviewee_id;
        $review->delete();

        // Update reviewee's average rating
        $reviewee = \App\Models\User::find($revieweeId);
        $avgRating = $reviewee->receivedReviews()->avg('rating') ?? 0;
        $reviewee->update(['rating' => $avgRating]);

        return response()->json([
            'message' => 'Review deleted',
        ]);
    }
}
