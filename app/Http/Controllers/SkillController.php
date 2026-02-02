<?php

namespace App\Http\Controllers;

use App\Models\Skill;
use App\Models\UserSkill;
use Illuminate\Http\Request;
use Inertia\Inertia;

class SkillController extends Controller
{
    public function index()
    {
        $skills = Skill::withCount([
            'userSkills as teachers_count' => function ($query) {
                $query->where('type', 'teaching');
            },
            'userSkills as learners_count' => function ($query) {
                $query->where('type', 'learning');
            },
        ])->orderBy('category')->orderBy('name')->get();

        $categories = Skill::distinct()->pluck('category')->sort()->values();

        return Inertia::render('Skills/Index', [
            'skills' => $skills,
            'categories' => $categories,
        ]);
    }
}
