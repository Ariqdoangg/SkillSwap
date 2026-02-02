<?php

use App\Http\Controllers\MatchController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\ProfileController;
use App\Http\Controllers\SessionController;
use App\Http\Controllers\SkillController;
use App\Http\Controllers\UserSkillController;
use App\Http\Controllers\ProfileViewController;
use App\Http\Controllers\ReviewController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});


// Protected routes
Route::middleware(['auth', 'verified'])->group(function () {

    // Dashboard
    Route::get('/dashboard', function () {
        $user = auth()->user();
        $teachingSkills = $user->teachingSkills()->with('skill')->get();
        $learningSkills = $user->learningSkills()->with('skill')->get();
        $pendingMatches = $user->receivedMatches()->where('status', 'pending')->count();

        return Inertia::render('Dashboard', [
            'teachingSkills' => $teachingSkills,
            'learningSkills' => $learningSkills,
            'stats' => [
                'teachingCount' => $teachingSkills->count(),
                'learningCount' => $learningSkills->count(),
                'pendingCount' => $pendingMatches,
            ],
        ]);
    })->name('dashboard');

    // Profile
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    // My Skills
    Route::get('/my-skills', [UserSkillController::class, 'index'])->name('my-skills.index');
    Route::post('/my-skills', [UserSkillController::class, 'store'])->name('my-skills.store');
    Route::delete('/my-skills/{userSkill}', [UserSkillController::class, 'destroy'])->name('my-skills.destroy');

    // Matches
    Route::get('/matches', [MatchController::class, 'index'])->name('matches.index');
    Route::get('/matches/find', [MatchController::class, 'find'])->name('matches.find');
    Route::post('/matches', [MatchController::class, 'store'])->name('matches.store');
    Route::post('/matches/{match}/accept', [MatchController::class, 'accept'])->name('matches.accept');
    Route::post('/matches/{match}/reject', [MatchController::class, 'reject'])->name('matches.reject');

    // Sessions
    Route::get('/sessions', [SessionController::class, 'index'])->name('sessions.index');
    Route::post('/sessions', [SessionController::class, 'store'])->name('sessions.store');
    Route::post('/sessions/{session}/complete', [SessionController::class, 'complete'])->name('sessions.complete');
    Route::post('/sessions/{session}/cancel', [SessionController::class, 'cancel'])->name('sessions.cancel');

    // Messages
    Route::get('/matches/{match}/messages', [MessageController::class, 'index'])->name('messages.index');
    Route::post('/messages', [MessageController::class, 'store'])->name('messages.store');

    // User Profile View
    Route::get('/users/{user}', [ProfileViewController::class, 'show'])->name('users.show');

    // Reviews
    Route::get('/reviews', [ReviewController::class, 'index'])->name('reviews.index');
    Route::post('/reviews', [ReviewController::class, 'store'])->name('reviews.store');

    // Browse Skills
    Route::get('/skills', [SkillController::class, 'index'])->name('skills.index');
});

require __DIR__.'/auth.php';
