<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Message;
use App\Models\SkillMatch;
use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index(Request $request, SkillMatch $match)
    {
        $userId = $request->user()->id;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $messages = $match->messages()->with('sender')->orderBy('created_at', 'asc')->get();

        // Mark as read
        $match->messages()
            ->where('sender_id', '!=', $userId)
            ->whereNull('read_at')
            ->update(['read_at' => now()]);

        return response()->json([
            'messages' => $messages,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'match_id' => 'required|exists:matches,id',
            'content' => 'required|string',
        ]);

        $match = SkillMatch::findOrFail($request->match_id);
        $userId = $request->user()->id;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        if ($match->status === 'rejected') {
            return response()->json(['message' => 'Cannot message on rejected match'], 422);
        }

        $message = Message::create([
            'match_id' => $match->id,
            'sender_id' => $userId,
            'content' => $request->content,
        ]);

        $message->load('sender');

        return response()->json([
            'message' => 'Message sent',
            'data' => $message,
        ], 201);
    }

    public function show(Request $request, Message $message)
    {
        $userId = $request->user()->id;
        $match = $message->match;

        if ($match->requester_id !== $userId && $match->receiver_id !== $userId) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return response()->json([
            'message' => $message->load('sender'),
        ]);
    }

    public function update(Request $request, Message $message)
    {
        if ($message->sender_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $request->validate([
            'content' => 'required|string',
        ]);

        $message->update(['content' => $request->content]);

        return response()->json([
            'message' => 'Message updated',
            'data' => $message,
        ]);
    }

    public function destroy(Request $request, Message $message)
    {
        if ($message->sender_id !== $request->user()->id) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        $message->delete();

        return response()->json([
            'message' => 'Message deleted',
        ]);
    }
}
