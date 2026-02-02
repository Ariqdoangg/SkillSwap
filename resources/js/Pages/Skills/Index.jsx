import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

export default function SkillsIndex({ auth, skills, categories }) {
    const [search, setSearch] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('all');

    const filteredSkills = skills.filter(skill => {
        const matchesSearch = skill.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = selectedCategory === 'all' || skill.category === selectedCategory;
        return matchesSearch && matchesCategory;
    });

    const groupedSkills = filteredSkills.reduce((acc, skill) => {
        if (!acc[skill.category]) {
            acc[skill.category] = [];
        }
        acc[skill.category].push(skill);
        return acc;
    }, {});

    const categoryIcons = {
        'Technology': '💻',
        'Music': '🎵',
        'Languages': '🌍',
        'Creative': '🎨',
        'Business': '💼',
        'Lifestyle': '🏃',
        'Academic': '📚',
    };

    const categoryColors = {
        'Technology': 'from-blue-500 to-cyan-500',
        'Music': 'from-purple-500 to-pink-500',
        'Languages': 'from-green-500 to-emerald-500',
        'Creative': 'from-pink-500 to-rose-500',
        'Business': 'from-yellow-500 to-orange-500',
        'Lifestyle': 'from-orange-500 to-red-500',
        'Academic': 'from-indigo-500 to-purple-500',
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div>
                    <h2 className="font-bold text-2xl text-gray-800 leading-tight">Browse Skills 🔍</h2>
                    <p className="text-gray-500 text-sm mt-1">Discover skills you can learn or teach</p>
                </div>
            }
        >
            <Head title="Browse Skills" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {/* Search & Filter */}
                    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
                        <div className="flex flex-col md:flex-row gap-4">
                            {/* Search Input */}
                            <div className="flex-1 relative">
                                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                                    <span className="text-gray-400">🔍</span>
                                </div>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search skills..."
                                    className="w-full pl-12 pr-4 py-3 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                />
                            </div>

                            {/* Category Filter */}
                            <div className="flex flex-wrap gap-2">
                                <button
                                    onClick={() => setSelectedCategory('all')}
                                    className={`px-4 py-2 rounded-xl font-medium transition ${
                                        selectedCategory === 'all'
                                            ? 'bg-indigo-500 text-white'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                    }`}
                                >
                                    All
                                </button>
                                {categories.map((cat) => (
                                    <button
                                        key={cat}
                                        onClick={() => setSelectedCategory(cat)}
                                        className={`px-4 py-2 rounded-xl font-medium transition ${
                                            selectedCategory === cat
                                                ? 'bg-indigo-500 text-white'
                                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                    >
                                        {categoryIcons[cat]} {cat}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Results Count */}
                    <p className="text-gray-500 text-sm mb-4 px-2">
                        Showing {filteredSkills.length} skills
                        {search && ` for "${search}"`}
                        {selectedCategory !== 'all' && ` in ${selectedCategory}`}
                    </p>

                    {/* Skills Grid */}
                    {Object.keys(groupedSkills).length === 0 ? (
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-12 text-center">
                            <div className="text-5xl mb-4">🔍</div>
                            <h3 className="text-xl font-bold text-gray-800 mb-2">No skills found</h3>
                            <p className="text-gray-500">Try adjusting your search or filter</p>
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {Object.entries(groupedSkills).map(([category, categorySkills]) => (
                                <div key={category}>
                                    <div className="flex items-center mb-4">
                                        <div className={`w-10 h-10 bg-gradient-to-r ${categoryColors[category]} rounded-xl flex items-center justify-center mr-3`}>
                                            <span className="text-white text-xl">{categoryIcons[category]}</span>
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-800">{category}</h3>
                                        <span className="ml-2 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs">
                                            {categorySkills.length} skills
                                        </span>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                                        {categorySkills.map((skill) => (
                                            <div
                                                key={skill.id}
                                                className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-lg hover:border-indigo-200 transition group cursor-pointer"
                                            >
                                                <div className="flex items-center mb-3">
                                                    <span className="text-3xl mr-3">{skill.icon}</span>
                                                    <div>
                                                        <h4 className="font-semibold text-gray-800 group-hover:text-indigo-600 transition">
                                                            {skill.name}
                                                        </h4>
                                                    </div>
                                                </div>
                                                <div className="flex items-center justify-between text-xs text-gray-500">
                                                    <span>{skill.teachers_count || 0} teachers</span>
                                                    <span>{skill.learners_count || 0} learners</span>
                                                </div>
                                                <Link
                                                    href={route('my-skills.index')}
                                                    className="mt-3 block w-full text-center bg-indigo-50 text-indigo-600 py-2 rounded-lg text-sm font-medium hover:bg-indigo-100 transition"
                                                >
                                                    + Add to My Skills
                                                </Link>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
