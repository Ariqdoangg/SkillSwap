import { Head, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

export default function MySkillsIndex({ auth, teachingSkills, learningSkills, allSkills }) {
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('teaching');

    const { data, setData, post, processing, reset, errors } = useForm({
        skill_id: '',
        type: 'teaching',
        level: 'beginner',
        description: '',
    });

    const openModal = (type) => {
        setModalType(type);
        setData('type', type);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        reset();
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('my-skills.store'), {
            onSuccess: () => closeModal(),
        });
    };

    const deleteSkill = (id) => {
        if (confirm('Remove this skill from your profile?')) {
            router.delete(route('my-skills.destroy', id));
        }
    };

    const usedSkillIds = [
        ...teachingSkills.map(s => s.skill_id),
        ...learningSkills.map(s => s.skill_id),
    ];

    const availableSkills = allSkills.filter(s => !usedSkillIds.includes(s.id));

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={
                <div>
                    <h2 className="font-bold text-2xl text-gray-800 leading-tight">My Skills 🎯</h2>
                    <p className="text-gray-500 text-sm mt-1">Manage your teaching and learning skills</p>
                </div>
            }
        >
            <Head title="My Skills" />

            <div className="py-8">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-6">
                        {/* Teaching Skills */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gradient-to-r from-emerald-500 to-teal-600 p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                                            <span className="text-2xl">🎓</span>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white">Skills I Can Teach</h3>
                                            <p className="text-emerald-100 text-sm">{teachingSkills.length} skills</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => openModal('teaching')}
                                        className="bg-white text-emerald-600 px-4 py-2 rounded-xl font-semibold hover:bg-emerald-50 transition shadow-lg"
                                    >
                                        + Add Skill
                                    </button>
                                </div>
                            </div>

                            <div className="p-6">
                                {teachingSkills.length === 0 ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                            <span className="text-3xl">🎓</span>
                                        </div>
                                        <p className="text-gray-500 mb-2">No teaching skills yet</p>
                                        <p className="text-gray-400 text-sm">Add skills you can teach others</p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {teachingSkills.map((us) => (
                                            <div key={us.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-xl border border-emerald-100 group hover:shadow-md transition">
                                                <div className="flex items-center">
                                                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-3 shadow-sm">
                                                        <span className="text-xl">{us.skill.icon}</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-800">{us.skill.name}</p>
                                                        <span className="inline-block bg-emerald-100 text-emerald-700 text-xs px-2 py-1 rounded-full mt-1">
                                                            {us.level}
                                                        </span>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => deleteSkill(us.id)}
                                                    className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition p-2 hover:bg-red-50 rounded-lg"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Learning Skills */}
                        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                            <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-6">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center">
                                        <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mr-4">
                                            <span className="text-2xl">📚</span>
                                        </div>
                                        <div>
                                            <h3 className="text-xl font-bold text-white">Skills I Want to Learn</h3>
                                            <p className="text-blue-100 text-sm">{learningSkills.length} skills</p>
                                        </div>
                                    </div>
                                    <button
                                        onClick={() => openModal('learning')}
                                        className="bg-white text-blue-600 px-4 py-2 rounded-xl font-semibold hover:bg-blue-50 transition shadow-lg"
                                    >
                                        + Add Skill
                                    </button>
                                </div>
                            </div>

                            <div className="p-6">
                                {learningSkills.length === 0 ? (
                                    <div className="text-center py-8">
                                        <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                                            <span className="text-3xl">📚</span>
                                        </div>
                                        <p className="text-gray-500 mb-2">No learning goals yet</p>
                                        <p className="text-gray-400 text-sm">Add skills you want to learn</p>
                                    </div>
                                ) : (
                                    <div className="space-y-3">
                                        {learningSkills.map((us) => (
                                            <div key={us.id} className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl border border-blue-100 group hover:shadow-md transition">
                                                <div className="flex items-center">
                                                    <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center mr-3 shadow-sm">
                                                        <span className="text-xl">{us.skill.icon}</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold text-gray-800">{us.skill.name}</p>
                                                        <span className="inline-block bg-blue-100 text-blue-700 text-xs px-2 py-1 rounded-full mt-1">
                                                            {us.level || 'beginner'}
                                                        </span>
                                                    </div>
                                                </div>
                                                <button
                                                    onClick={() => deleteSkill(us.id)}
                                                    className="opacity-0 group-hover:opacity-100 text-red-400 hover:text-red-600 transition p-2 hover:bg-red-50 rounded-lg"
                                                >
                                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                                    </svg>
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Skill Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4 shadow-2xl">
                        <div className="flex items-center mb-6">
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 ${
                                modalType === 'teaching' ? 'bg-emerald-100' : 'bg-blue-100'
                            }`}>
                                <span className="text-2xl">{modalType === 'teaching' ? '🎓' : '📚'}</span>
                            </div>
                            <div>
                                <h3 className="text-xl font-bold text-gray-800">
                                    {modalType === 'teaching' ? 'Add Teaching Skill' : 'Add Learning Goal'}
                                </h3>
                                <p className="text-gray-500 text-sm">
                                    {modalType === 'teaching' ? 'Share what you can teach' : 'Tell us what you want to learn'}
                                </p>
                            </div>
                        </div>

                        <form onSubmit={submit}>
                            <div className="mb-4">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Select Skill</label>
                                <select
                                    value={data.skill_id}
                                    onChange={(e) => setData('skill_id', e.target.value)}
                                    className="w-full border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    required
                                >
                                    <option value="">Choose a skill...</option>
                                    {availableSkills.map((skill) => (
                                        <option key={skill.id} value={skill.id}>
                                            {skill.icon} {skill.name}
                                        </option>
                                    ))}
                                </select>
                                {errors.skill_id && <p className="text-red-500 text-xs mt-1">{errors.skill_id}</p>}
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Level</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {['beginner', 'intermediate', 'advanced'].map((level) => (
                                        <button
                                            key={level}
                                            type="button"
                                            onClick={() => setData('level', level)}
                                            className={`py-3 px-4 rounded-xl text-sm font-medium capitalize transition ${
                                                data.level === level
                                                    ? 'bg-indigo-500 text-white shadow-lg'
                                                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                            }`}
                                        >
                                            {level}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="mb-6">
                                <label className="block text-sm font-semibold text-gray-700 mb-2">Description (Optional)</label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className="w-full border-gray-200 rounded-xl shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500"
                                    rows="3"
                                    placeholder={modalType === 'teaching' ? 'Tell others about your experience...' : 'What specifically do you want to learn?'}
                                />
                            </div>

                            <div className="flex space-x-3">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="flex-1 py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-semibold hover:bg-gray-200 transition"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`flex-1 py-3 px-4 text-white rounded-xl font-semibold transition shadow-lg ${
                                        modalType === 'teaching'
                                            ? 'bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700'
                                            : 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-blue-600 hover:to-indigo-700'
                                    }`}
                                >
                                    {processing ? 'Adding...' : 'Add Skill'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
