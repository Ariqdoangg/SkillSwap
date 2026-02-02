<?php

namespace App\Http\Controllers;

use App\Models\Skill;
use App\Models\UserSkill;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserSkillController extends Controller
{
    public function index(Request $request)
    {
        $teachingSkills = $request->user()->teachingSkills()->with('skill')->get();
        $learningSkills = $request->user()->learningSkills()->with('skill')->get();
        $allSkills = Skill::all();

        return Inertia::render('MySkills/Index', [
            'teachingSkills' => $teachingSkills,
            'learningSkills' => $learningSkills,
            'allSkills' => $allSkills,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'skill_id' => 'required|exists:skills,id',
            'type' => 'required|in:teach,learn',
            'level' => 'required|in:beginner,intermediate,advanced,expert',
            'description' => 'nullable|string',
        ]);

        $exists = UserSkill::where('user_id', $request->user()->id)
            ->where('skill_id', $request->skill_id)
            ->where('type', $request->type)
            ->exists();

        if ($exists) {
            return back()->withErrors(['skill_id' => 'You already have this skill listed.']);
        }

        UserSkill::create([
            'user_id' => $request->user()->id,
            'skill_id' => $request->skill_id,
            'type' => $request->type,
            'level' => $request->level,
            'description' => $request->description,
        ]);

        return back()->with('success', 'Skill added successfully!');
    }

    public function destroy(Request $request, UserSkill $userSkill)
    {
        if ($userSkill->user_id !== $request->user()->id) {
            abort(403);
        }

        $userSkill->delete();

        return back()->with('success', 'Skill removed successfully!');
    }
}
