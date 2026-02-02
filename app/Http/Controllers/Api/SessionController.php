<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SkillMatch;
use App\Models\SkillSession;
use Illuminate\Http\Request;

class SessionController extends Controller
{
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $sessions = SkillSession::whereHas('match', function ($query) use ($userId) {
            $query->where('requester_id', $userId)->orWhere('receiver_id', $userId);
        })->with(['match.requester', 'match.receiver', 'match.offeredSkill', 'match.wantedSkill'])
          ->orderBy('scheduled_at', 'desc')
          ->get();

        return response()->json([
            'sessions' => $sessions,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'match_id' => 'required|exists:matches,id',
            'scheduled_at' => 'required|date|after:now',
            'duration' => 'required|integer|min:30|max:180',
            'notes' => 'nullable|string',
        ]);

        $match = SkillMatch::findOrFail($request->match_id);
        $userId = $request->user()->id;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($match->status !== 'accepted') {
            return response()->json(['message' => 'Match must be accepted first'], 422);
        }

        $session = SkillSession::create([
            'match_id' => $match->id,
            'scheduled_at' => $request->scheduled_at,
            'duration' => $request->duration,
            'notes' => $request->notes,
            'status' => 'scheduled',
        ]);

        $session->load('match');

        return response()->json([
            'message' => 'Session scheduled successfully',
            'session' => $session,
        ], 201);
    }

    public function show(Request $request, SkillSession $session)
    {
        $userId = $request->user()->id;
        $match = $session->match;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $session->load(['match.requester', 'match.receiver', 'match.offeredSkill', 'match.wantedSkill', 'reviews']);

        return response()->json([
            'session' => $session,
        ]);
    }

    public function complete(Request $request, SkillSession $session)
    {
        $userId = $request->user()->id;
        $match = $session->match;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($session->status !== 'scheduled') {
            return response()->json(['message' => 'Session is not scheduled'], 422);
        }

        $session->update(['status' => 'completed']);

        // Exchange credits
        $requester = $match->requester;
        $receiver = $match->receiver;

        $requester->increment('credits', $session->credits_exchanged);
        $receiver->increment('credits', $session->credits_exchanged);

        return response()->json([
            'message' => 'Session completed! Credits exchanged.',
            'session' => $session,
        ]);
    }

    public function cancel(Request $request, SkillSession $session)
    {
        $userId = $request->user()->id;
        $match = $session->match;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($session->status !== 'scheduled') {
            return response()->json(['message' => 'Session is not scheduled'], 422);
        }

        $session->update(['status' => 'cancelled']);

        return response()->json([
            'message' => 'Session cancelled',
            'session' => $session,
        ]);
    }

    public function update(Request $request, SkillSession $session)
    {
        $userId = $request->user()->id;
        $match = $session->match;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'scheduled_at' => 'sometimes|date|after:now',
            'duration' => 'sometimes|integer|min:30|max:180',
            'notes' => 'nullable|string',
        ]);

        $session->update($request->only(['scheduled_at', 'duration', 'notes']));

        return response()->json([
            'message' => 'Session updated successfully',
            'session' => $session,
        ]);
    }

    public function destroy(Request $request, SkillSession $session)
    {
        $userId = $request->user()->id;
        $match = $session->match;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $session->delete();

        return response()->json([
            'message' => 'Session deleted',
        ]);
    }
}
