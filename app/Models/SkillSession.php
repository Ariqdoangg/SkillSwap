<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class SkillSession extends Model
{
    use HasFactory;

    protected $table = 'skill_sessions';

    protected $fillable = [
        'match_id',
        'scheduled_at',
        'duration',
        'status',
        'notes',
        'credits_exchanged',
    ];

    protected $casts = [
        'scheduled_at' => 'datetime',
    ];

    public function match()
    {
        return $this->belongsTo(SkillMatch::class, 'match_id');
    }

    public function reviews()
    {
        return $this->hasMany(Review::class, 'session_id');
    }
}
