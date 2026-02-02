<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Skill;
use Illuminate\Http\Request;

class SkillController extends Controller
{
    public function index()
    {
        $skills = Skill::all()->groupBy('category');

        return response()->json([
            'skills' => $skills,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:255',
            'category' => 'required|string|max:255',
            'icon' => 'nullable|string',
        ]);

        $skill = Skill::create($request->all());

        return response()->json([
            'message' => 'Skill created successfully',
            'skill' => $skill,
        ], 201);
    }

    public function show(Skill $skill)
    {
        return response()->json([
            'skill' => $skill,
        ]);
    }

    public function update(Request $request, Skill $skill)
    {
        $request->validate([
            'name' => 'sometimes|string|max:255',
            'category' => 'sometimes|string|max:255',
            'icon' => 'nullable|string',
        ]);

        $skill->update($request->all());

        return response()->json([
            'message' => 'Skill updated successfully',
            'skill' => $skill,
        ]);
    }

    public function destroy(Skill $skill)
    {
        $skill->delete();

        return response()->json([
            'message' => 'Skill deleted successfully',
        ]);
    }
}
