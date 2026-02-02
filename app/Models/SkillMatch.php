<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SkillMatch extends Model
{
    use HasFactory;

    protected $table = 'matches';  // Add this line!

    protected $fillable = [
        'requester_id',
        'receiver_id',
        'skill_offered',
        'skill_wanted',
        'message',
        'status',
    ];

    public function requester()
    {
        return $this->belongsTo(User::class, 'requester_id');
    }

    public function receiver()
    {
        return $this->belongsTo(User::class, 'receiver_id');
    }

    public function offeredSkill()
    {
        return $this->belongsTo(Skill::class, 'skill_offered');
    }

    public function wantedSkill()
    {
        return $this->belongsTo(Skill::class, 'skill_wanted');
    }

    public function sessions()
    {
        return $this->hasMany(SkillSession::class, 'match_id');
    }

    public function messages()
    {
        return $this->hasMany(Message::class, 'match_id');
    }
}
