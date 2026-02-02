<?php

namespace App\Http\Controllers;

use App\Models\SkillMatch;
use App\Models\SkillSession;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SessionController extends Controller
{
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        $sessions = SkillSession::whereHas('match', function ($query) use ($userId) {
            $query->where('requester_id', $userId)->orWhere('receiver_id', $userId);
        })
        ->with(['match.requester', 'match.receiver', 'match.offeredSkill', 'match.wantedSkill'])
        ->orderBy('scheduled_at', 'desc')
        ->get();

        return Inertia::render('Sessions/Index', [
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
            abort(403);
        }

        SkillSession::create([
            'match_id' => $match->id,
            'scheduled_at' => $request->scheduled_at,
            'duration' => $request->duration,
            'notes' => $request->notes,
            'status' => 'scheduled',
        ]);

        return back()->with('success', 'Session scheduled!');
    }

    public function complete(SkillSession $session, Request $request)
    {
        $userId = $request->user()->id;
        $match = $session->match;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            abort(403);
        }

        $session->update(['status' => 'completed']);

        // Exchange credits
        $match->requester->increment('credits', $session->credits_exchanged);
        $match->receiver->increment('credits', $session->credits_exchanged);

        return back()->with('success', 'Session completed! Credits exchanged.');
    }

    public function cancel(SkillSession $session, Request $request)
    {
        $userId = $request->user()->id;
        $match = $session->match;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            abort(403);
        }

        $session->update(['status' => 'cancelled']);

        return back()->with('success', 'Session cancelled.');
    }
}
