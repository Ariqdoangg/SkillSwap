<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\SkillMatch;
use App\Models\User;
use Illuminate\Http\Request;

class MatchController extends Controller
{
    public function index(Request $request)
    {
        $sent = $request->user()->sentMatches()->with(['receiver', 'offeredSkill', 'wantedSkill'])->get();
        $received = $request->user()->receivedMatches()->with(['requester', 'offeredSkill', 'wantedSkill'])->get();

        return response()->json([
            'sent_matches' => $sent,
            'received_matches' => $received,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'receiver_id' => 'required|exists:users,id',
            'skill_offered' => 'required|exists:skills,id',
            'skill_wanted' => 'required|exists:skills,id',
            'message' => 'nullable|string',
        ]);

        if ($request->receiver_id == $request->user()->id) {
            return response()->json([
                'message' => 'You cannot match with yourself',
            ], 422);
        }

        $exists = SkillMatch::where('requester_id', $request->user()->id)
            ->where('receiver_id', $request->receiver_id)
            ->where('status', 'pending')
            ->exists();

        if ($exists) {
            return response()->json([
                'message' => 'You already have a pending match request with this user',
            ], 422);
        }

        $match = SkillMatch::create([
            'requester_id' => $request->user()->id,
            'receiver_id' => $request->receiver_id,
            'skill_offered' => $request->skill_offered,
            'skill_wanted' => $request->skill_wanted,
            'message' => $request->message,
            'status' => 'pending',
        ]);

        $match->load(['receiver', 'offeredSkill', 'wantedSkill']);

        return response()->json([
            'message' => 'Match request sent successfully',
            'match' => $match,
        ], 201);
    }

    public function show(Request $request, SkillMatch $match)
    {
        if ($match->requester_id !== $request->user()->id && $match->receiver_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $match->load(['requester', 'receiver', 'offeredSkill', 'wantedSkill', 'sessions', 'messages']);

        return response()->json([
            'match' => $match,
        ]);
    }

    public function accept(Request $request, SkillMatch $match)
    {
        if ($match->receiver_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($match->status !== 'pending') {
            return response()->json(['message' => 'Match is not pending'], 422);
        }

        $match->update(['status' => 'accepted']);

        return response()->json([
            'message' => 'Match accepted successfully',
            'match' => $match,
        ]);
    }

    public function reject(Request $request, SkillMatch $match)
    {
        if ($match->receiver_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($match->status !== 'pending') {
            return response()->json(['message' => 'Match is not pending'], 422);
        }

        $match->update(['status' => 'rejected']);

        return response()->json([
            'message' => 'Match rejected',
            'match' => $match,
        ]);
    }

    public function findMatches(Request $request)
    {
        $user = $request->user();

        $teachingSkillIds = $user->teachingSkills()->pluck('skill_id');
        $learningSkillIds = $user->learningSkills()->pluck('skill_id');

        if ($teachingSkillIds->isEmpty() || $learningSkillIds->isEmpty()) {
            return response()->json([
                'message' => 'Please add skills you can teach and want to learn first',
                'potential_matches' => [],
            ]);
        }

        $potentialMatches = User::where('id', '!=', $user->id)
            ->whereHas('teachingSkills', function ($query) use ($learningSkillIds) {
                $query->whereIn('skill_id', $learningSkillIds);
            })
            ->whereHas('learningSkills', function ($query) use ($teachingSkillIds) {
                $query->whereIn('skill_id', $teachingSkillIds);
            })
            ->with(['teachingSkills.skill', 'learningSkills.skill'])
            ->get();

        return response()->json([
            'potential_matches' => $potentialMatches,
        ]);
    }

    public function destroy(Request $request, SkillMatch $match)
    {
        if ($match->requester_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($match->status !== 'pending') {
            return response()->json(['message' => 'Can only cancel pending matches'], 422);
        }

        $match->delete();

        return response()->json([
            'message' => 'Match request cancelled',
        ]);
    }
}
