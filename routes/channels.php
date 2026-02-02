<?php

use App\Models\SkillMatch;
use Illuminate\Support\Facades\Broadcast;

Broadcast::channel('App.Models.User.{id}', function ($user, $id) {
    return (int) $user->id === (int) $id;
});

Broadcast::channel('match.{matchId}', function ($user, $matchId) {
    $match = SkillMatch::find($matchId);

    if (!$match) {
        return false;
    }

    return $user->id === $match->requester_id || $user->id === $match->receiver_id;
});
