<?php

namespace App\Http\Controllers;

use App\Events\MessageSent;
use App\Models\Message;
use App\Models\SkillMatch;
use Illuminate\Http\Request;
use Inertia\Inertia;

class MessageController extends Controller
{
    public function index(Request $request, SkillMatch $match)
    {
        $userId = $request->user()->id;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            abort(403);
        }

        $messages = Message::where('match_id', $match->id)
            ->with('sender')
            ->orderBy('created_at', 'asc')
            ->get();

        // Mark messages as read
        Message::where('match_id', $match->id)
            ->where('sender_id', '!=', $userId)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        $match->load(['requester', 'receiver', 'offeredSkill', 'wantedSkill']);

        return Inertia::render('Messages/Index', [
            'match' => $match,
            'messages' => $messages,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'match_id' => 'required|exists:matches,id',
            'content' => 'required|string|max:1000',
        ]);

        $match = SkillMatch::findOrFail($request->match_id);
        $userId = $request->user()->id;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            abort(403);
        }

        $message = Message::create([
            'match_id' => $request->match_id,
            'sender_id' => $userId,
            'content' => $request->content,
        ]);

        // Broadcast the message
        broadcast(new MessageSent($message))->toOthers();

        return back();
    }
}
