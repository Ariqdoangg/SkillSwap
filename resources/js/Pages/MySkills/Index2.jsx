import { Head, useForm, router } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

export default function MySkillsIndex({ auth, teachingSkills, learningSkills, allSkills }) {
    const [showModal, setShowModal] = useState(false);
    const [skillType, setSkillType] = useState('teach');

    const { data, setData, post, processing, errors, reset } = useForm({
        skill_id: '',
        type: 'teach',
        level: 'beginner',
        description: '',
    });

    const openModal = (type) => {
        setSkillType(type);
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
        if (confirm('Are you sure you want to remove this skill?')) {
            router.delete(route('my-skills.destroy', id));
        }
    };

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">My Skills</h2>}
        >
            <Head title="My Skills" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Skills I Can Teach */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold text-green-700">🎓 Skills I Can Teach</h3>
                                <button
                                    onClick={() => openModal('teach')}
                                    className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 text-sm"
                                >
                                    + Add Skill
                                </button>
                            </div>

                            {teachingSkills.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">
                                    You haven't added any teaching skills yet.
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {teachingSkills.map((us) => (
                                        <div key={us.id} className="flex items-center justify-between bg-green-50 p-3 rounded-lg">
                                            <div>
                                                <span className="text-xl mr-2">{us.skill.icon}</span>
                                                <span className="font-medium">{us.skill.name}</span>
                                                <span className="ml-2 text-xs bg-green-200 text-green-800 px-2 py-1 rounded">
                                                    {us.level}
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => deleteSkill(us.id)}
                                                className="text-red-600 hover:text-red-800"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Skills I Want to Learn */}
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                            <div className="flex justify-between items-center mb-4">
                                <h3 className="text-lg font-semibold text-blue-700">📚 Skills I Want to Learn</h3>
                                <button
                                    onClick={() => openModal('learn')}
                                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 text-sm"
                                >
                                    + Add Skill
                                </button>
                            </div>

                            {learningSkills.length === 0 ? (
                                <p className="text-gray-500 text-center py-8">
                                    You haven't added any learning goals yet.
                                </p>
                            ) : (
                                <div className="space-y-3">
                                    {learningSkills.map((us) => (
                                        <div key={us.id} className="flex items-center justify-between bg-blue-50 p-3 rounded-lg">
                                            <div>
                                                <span className="text-xl mr-2">{us.skill.icon}</span>
                                                <span className="font-medium">{us.skill.name}</span>
                                                <span className="ml-2 text-xs bg-blue-200 text-blue-800 px-2 py-1 rounded">
                                                    {us.level}
                                                </span>
                                            </div>
                                            <button
                                                onClick={() => deleteSkill(us.id)}
                                                className="text-red-600 hover:text-red-800"
                                            >
                                                ✕
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Add Skill Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                        <h3 className="text-lg font-semibold mb-4">
                            {skillType === 'teach' ? '🎓 Add Teaching Skill' : '📚 Add Learning Goal'}
                        </h3>

                        <form onSubmit={submit}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Skill</label>
                                <select
                                    value={data.skill_id}
                                    onChange={(e) => setData('skill_id', e.target.value)}
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    <option value="">Select a skill...</option>
                                    {allSkills.map((skill) => (
                                        <option key={skill.id} value={skill.id}>
                                            {skill.icon} {skill.name} ({skill.category})
                                        </option>
                                    ))}
                                </select>
                                {errors.skill_id && <p className="text-red-500 text-sm mt-1">{errors.skill_id}</p>}
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Level</label>
                                <select
                                    value={data.level}
                                    onChange={(e) => setData('level', e.target.value)}
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                >
                                    <option value="beginner">Beginner</option>
                                    <option value="intermediate">Intermediate</option>
                                    <option value="advanced">Advanced</option>
                                    <option value="expert">Expert</option>
                                </select>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">Description (Optional)</label>
                                <textarea
                                    value={data.description}
                                    onChange={(e) => setData('description', e.target.value)}
                                    className="w-full border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    rows="3"
                                    placeholder="Tell others about your experience..."
                                />
                            </div>

                            <div className="flex justify-end space-x-3">
                                <button
                                    type="button"
                                    onClick={closeModal}
                                    className="px-4 py-2 text-gray-600 hover:text-gray-800"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className={`px-4 py-2 rounded-lg text-white ${
                                        skillType === 'teach' ? 'bg-green-600 hover:bg-green-700' : 'bg-blue-600 hover:bg-blue-700'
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
