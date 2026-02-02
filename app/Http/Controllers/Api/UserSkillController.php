<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserSkill;
use Illuminate\Http\Request;

class UserSkillController extends Controller
{
    public function index(Request $request)
    {
        $skills = $request->user()->skills()->with('skill')->get();

        return response()->json([
            'skills' => $skills,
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
            return response()->json([
                'message' => 'You already have this skill listed',
            ], 422);
        }

        $userSkill = UserSkill::create([
            'user_id' => $request->user()->id,
            'skill_id' => $request->skill_id,
            'type' => $request->type,
            'level' => $request->level,
            'description' => $request->description,
        ]);

        $userSkill->load('skill');

        return response()->json([
            'message' => 'Skill added successfully',
            'user_skill' => $userSkill,
        ], 201);
    }

    public function show(Request $request, UserSkill $userSkill)
    {
        if ($userSkill->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return response()->json([
            'user_skill' => $userSkill->load('skill'),
        ]);
    }

    public function update(Request $request, UserSkill $userSkill)
    {
        if ($userSkill->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'level' => 'sometimes|in:beginner,intermediate,advanced,expert',
            'description' => 'nullable|string',
        ]);

        $userSkill->update($request->only(['level', 'description']));

        return response()->json([
            'message' => 'Skill updated successfully',
            'user_skill' => $userSkill,
        ]);
    }

    public function destroy(Request $request, UserSkill $userSkill)
    {
        if ($userSkill->user_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $userSkill->delete();

        return response()->json([
            'message' => 'Skill removed successfully',
        ]);
    }
}
