<?php

namespace App\Http\Controllers;

use App\Models\SkillMatch;
use App\Models\User;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MatchController extends Controller
{
    public function index(Request $request)
    {
        $sentMatches = $request->user()->sentMatches()
            ->with(['receiver', 'offeredSkill', 'wantedSkill'])
            ->latest()
            ->get();

        $receivedMatches = $request->user()->receivedMatches()
            ->with(['requester', 'offeredSkill', 'wantedSkill'])
            ->latest()
            ->get();

        return Inertia::render('Matches/Index', [
            'sentMatches' => $sentMatches,
            'receivedMatches' => $receivedMatches,
        ]);
    }

    public function find(Request $request)
    {
        $user = $request->user();

        $teachingSkillIds = $user->teachingSkills()->pluck('skill_id');
        $learningSkillIds = $user->learningSkills()->pluck('skill_id');

        $potentialMatches = collect();

        if ($teachingSkillIds->isNotEmpty() && $learningSkillIds->isNotEmpty()) {
            $potentialMatches = User::where('id', '!=', $user->id)
                ->whereHas('teachingSkills', function ($query) use ($learningSkillIds) {
                    $query->whereIn('skill_id', $learningSkillIds);
                })
                ->whereHas('learningSkills', function ($query) use ($teachingSkillIds) {
                    $query->whereIn('skill_id', $teachingSkillIds);
                })
                ->with(['teachingSkills.skill', 'learningSkills.skill'])
                ->get();
        }

        return Inertia::render('Matches/Find', [
            'potentialMatches' => $potentialMatches,
            'userTeachingSkills' => $user->teachingSkills()->with('skill')->get(),
            'userLearningSkills' => $user->learningSkills()->with('skill')->get(),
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

        SkillMatch::create([
            'requester_id' => $request->user()->id,
            'receiver_id' => $request->receiver_id,
            'skill_offered' => $request->skill_offered,
            'skill_wanted' => $request->skill_wanted,
            'message' => $request->message,
            'status' => 'pending',
        ]);

        return redirect()->route('matches.index')->with('success', 'Match request sent!');
    }

    public function accept(SkillMatch $match, Request $request)
    {
        if ($match->receiver_id !== $request->user()->id) {
            abort(403);
        }

        $match->update(['status' => 'accepted']);

        return back()->with('success', 'Match accepted!');
    }

    public function reject(SkillMatch $match, Request $request)
    {
        if ($match->receiver_id !== $request->user()->id) {
            abort(403);
        }

        $match->update(['status' => 'rejected']);

        return back()->with('success', 'Match rejected.');
    }
}
