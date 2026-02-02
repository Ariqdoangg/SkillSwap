<?php

namespace Database\Seeders;

use App\Models\Skill;
use Illuminate\Database\Seeder;

class SkillSeeder extends Seeder
{
    public function run(): void
    {
        $skills = [
            // Technology
            ['name' => 'Python', 'category' => 'Technology', 'icon' => '🐍'],
            ['name' => 'JavaScript', 'category' => 'Technology', 'icon' => '💛'],
            ['name' => 'Flutter', 'category' => 'Technology', 'icon' => '📱'],
            ['name' => 'Laravel', 'category' => 'Technology', 'icon' => '🔴'],
            ['name' => 'React', 'category' => 'Technology', 'icon' => '⚛️'],
            ['name' => 'Web Development', 'category' => 'Technology', 'icon' => '🌐'],
            ['name' => 'Data Science', 'category' => 'Technology', 'icon' => '📊'],
            ['name' => 'UI/UX Design', 'category' => 'Technology', 'icon' => '🎨'],

            // Music
            ['name' => 'Guitar', 'category' => 'Music', 'icon' => '🎸'],
            ['name' => 'Piano', 'category' => 'Music', 'icon' => '🎹'],
            ['name' => 'Violin', 'category' => 'Music', 'icon' => '🎻'],
            ['name' => 'Singing', 'category' => 'Music', 'icon' => '🎤'],
            ['name' => 'Music Production', 'category' => 'Music', 'icon' => '🎧'],
            ['name' => 'Drums', 'category' => 'Music', 'icon' => '🥁'],

            // Languages
            ['name' => 'English', 'category' => 'Languages', 'icon' => '🇬🇧'],
            ['name' => 'Mandarin', 'category' => 'Languages', 'icon' => '🇨🇳'],
            ['name' => 'Japanese', 'category' => 'Languages', 'icon' => '🇯🇵'],
            ['name' => 'Korean', 'category' => 'Languages', 'icon' => '🇰🇷'],
            ['name' => 'Arabic', 'category' => 'Languages', 'icon' => '🇸🇦'],
            ['name' => 'Bahasa Melayu', 'category' => 'Languages', 'icon' => '🇲🇾'],

            // Creative
            ['name' => 'Photography', 'category' => 'Creative', 'icon' => '📷'],
            ['name' => 'Video Editing', 'category' => 'Creative', 'icon' => '🎬'],
            ['name' => 'Graphic Design', 'category' => 'Creative', 'icon' => '🖼️'],
            ['name' => 'Drawing', 'category' => 'Creative', 'icon' => '✏️'],
            ['name' => 'Content Writing', 'category' => 'Creative', 'icon' => '✍️'],
            ['name' => '3D Modeling', 'category' => 'Creative', 'icon' => '🎮'],

            // Business
            ['name' => 'Digital Marketing', 'category' => 'Business', 'icon' => '📈'],
            ['name' => 'Public Speaking', 'category' => 'Business', 'icon' => '🎙️'],
            ['name' => 'Financial Planning', 'category' => 'Business', 'icon' => '💰'],
            ['name' => 'Entrepreneurship', 'category' => 'Business', 'icon' => '🚀'],
            ['name' => 'Project Management', 'category' => 'Business', 'icon' => '📋'],

            // Lifestyle
            ['name' => 'Cooking', 'category' => 'Lifestyle', 'icon' => '👨‍🍳'],
            ['name' => 'Fitness Training', 'category' => 'Lifestyle', 'icon' => '💪'],
            ['name' => 'Yoga', 'category' => 'Lifestyle', 'icon' => '🧘'],
            ['name' => 'Makeup', 'category' => 'Lifestyle', 'icon' => '💄'],
            ['name' => 'Fashion Styling', 'category' => 'Lifestyle', 'icon' => '👗'],

            // Academic
            ['name' => 'Mathematics', 'category' => 'Academic', 'icon' => '🔢'],
            ['name' => 'Physics', 'category' => 'Academic', 'icon' => '⚛️'],
            ['name' => 'Chemistry', 'category' => 'Academic', 'icon' => '🧪'],
            ['name' => 'Biology', 'category' => 'Academic', 'icon' => '🧬'],
            ['name' => 'History', 'category' => 'Academic', 'icon' => '📜'],
        ];

        foreach ($skills as $skill) {
            Skill::create($skill);
        }
    }
}
