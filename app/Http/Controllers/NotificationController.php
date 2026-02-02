<?php

namespace App\Http\Controllers;

use App\Models\SkillMatch;
use App\Models\Message;
use Illuminate\Http\Request;

class NotificationController extends Controller
{
    public function index(Request $request)
    {
        $userId = $request->user()->id;

        // Get pending match requests
        $pendingMatches = SkillMatch::where('receiver_id', $userId)
            ->where('status', 'pending')
            ->with(['requester', 'offeredSkill', 'wantedSkill'])
            ->latest()
            ->take(10)
            ->get()
            ->map(function ($match) {
                return [
                    'id' => 'match_' . $match->id,
                    'type' => 'match_request',
                    'title' => 'New Skill Swap Request',
                    'message' => $match->requester->name . ' wants to swap skills with you',
                    'link' => route('matches.index'),
                    'created_at' => $match->created_at,
                    'read' => false,
                ];
            });

        // Get unread messages
        $unreadMessages = Message::where('match_id', function ($query) use ($userId) {
                $query->select('id')
                    ->from('matches')
                    ->where('requester_id', $userId)
                    ->orWhere('receiver_id', $userId);
            })
            ->where('sender_id', '!=', $userId)
            ->whereNull('read_at')
            ->with(['sender', 'match'])
            ->latest()
            ->take(10)
            ->get()
            ->map(function ($message) {
                return [
                    'id' => 'message_' . $message->id,
                    'type' => 'new_message',
                    'title' => 'New Message',
                    'message' => $message->sender->name . ': ' . substr($message->content, 0, 50) . '...',
                    'link' => route('messages.index', $message->match_id),
                    'created_at' => $message->created_at,
                    'read' => false,
                ];
            });

        $notifications = $pendingMatches->merge($unreadMessages)
            ->sortByDesc('created_at')
            ->take(10)
            ->values();

        return response()->json([
            'notifications' => $notifications,
            'unread_count' => $notifications->count(),
        ]);
    }
}
