<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

class User extends Authenticatable
{
    use HasApiTokens, HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
        'avatar',
        'bio',
        'location',
        'credits',
        'rating',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'credits' => 'integer',
            'rating' => 'decimal:2',
        ];
    }

    // Skills relationships
    public function skills()
    {
        return $this->hasMany(UserSkill::class);
    }

    public function teachingSkills()
    {
        return $this->hasMany(UserSkill::class)->where('type', 'teach');
    }

    public function learningSkills()
    {
        return $this->hasMany(UserSkill::class)->where('type', 'learn');
    }

    // Match relationships
    public function sentMatches()
    {
        return $this->hasMany(SkillMatch::class, 'requester_id');
    }

    public function receivedMatches()
    {
        return $this->hasMany(SkillMatch::class, 'receiver_id');
    }

    // Reviews
    public function givenReviews()
    {
        return $this->hasMany(Review::class, 'reviewer_id');
    }

    public function receivedReviews()
    {
        return $this->hasMany(Review::class, 'reviewee_id');
    }

    // Messages
    public function messages()
    {
        return $this->hasMany(Message::class, 'sender_id');
    }
}
