import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { useState } from 'react';

export default function MatchesFind({ auth, potentialMatches, userTeachingSkills, userLearningSkills }) {
    const [showModal, setShowModal] = useState(false);
    const [selectedUser, setSelectedUser] = useState(null);

    const { data, setData, post, processing, reset } = useForm({
        receiver_id: '',
        skill_offered: '',
        skill_wanted: '',
        message: '',
    });

    const openModal = (user) => {
        setSelectedUser(user);
        setData('receiver_id', user.id);
        setShowModal(true);
    };

    const closeModal = () => {
        setShowModal(false);
        setSelectedUser(null);
        reset();
    };

    const submit = (e) => {
        e.preventDefault();
        post(route('matches.store'), {
            onSuccess: () => closeModal(),
        });
    };

    const hasSkills = userTeachingSkills.length > 0 && userLearningSkills.length > 0;

    return (
        <AuthenticatedLayout
            user={auth.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Find Skill Partners</h2>}
        >
            <Head title="Find Matches" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    {!hasSkills ? (
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 text-center">
                            <div className="text-6xl mb-4">🎯</div>
                            <h3 className="text-xl font-semibold mb-2">Set Up Your Skills First!</h3>
                            <p className="text-gray-600 mb-4">
                                To find matches, you need to add skills you can teach AND skills you want to learn.
                            </p>
                            <a
                                href={route('my-skills.index')}
                                className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700"
                            >
                                Add My Skills
                            </a>
                        </div>
                    ) : potentialMatches.length === 0 ? (
                        <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6 text-center">
                            <div className="text-6xl mb-4">😔</div>
                            <h3 className="text-xl font-semibold mb-2">No Matches Found Yet</h3>
                            <p className="text-gray-600">
                                No one with complementary skills found. Try adding more skills or check back later!
                            </p>
                        </div>
                    ) : (
                        <div>
                            <div className="mb-6 bg-green-50 border border-green-200 rounded-lg p-4">
                                <p className="text-green-800">
                                    Found <strong>{potentialMatches.length}</strong> potential skill swap partners!
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {potentialMatches.map((user) => (
                                    <div key={user.id} className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                                        <div className="flex items-center mb-4">
                                            <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-xl">
                                                {user.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div className="ml-3">
                                                <h3 className="font-semibold">{user.name}</h3>
                                                <p className="text-sm text-gray-500">{user.location || 'Location not set'}</p>
                                            </div>
                                        </div>

                                        {user.bio && (
                                            <p className="text-gray-600 text-sm mb-4">{user.bio}</p>
                                        )}

                                        <div className="mb-4">
                                            <h4 className="text-sm font-medium text-green-700 mb-2">Can Teach:</h4>
                                            <div className="flex flex-wrap gap-1">
                                                {user.teaching_skills.map((us) => (
                                                    <span key={us.id} className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs">
                                                        {us.skill.icon} {us.skill.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <div className="mb-4">
                                            <h4 className="text-sm font-medium text-blue-700 mb-2">Wants to Learn:</h4>
                                            <div className="flex flex-wrap gap-1">
                                                {user.learning_skills.map((us) => (
                                                    <span key={us.id} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-xs">
                                                        {us.skill.icon} {us.skill.name}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>

                                        <button
                                            onClick={() => openModal(user)}
                                            className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
                                        >
                                            Request Skill Swap
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {showModal && selectedUser && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md mx-4">
                        <h3 className="text-lg font-semibold mb-4">
                            Request Swap with {selectedUser.name}
                        </h3>

                        <form onSubmit={submit}>
                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Skill You Will Teach
                                </label>
                                <select
                                    value={data.skill_offered}
                                    onChange={(e) => setData('skill_offered', e.target.value)}
                                    className="w-full border-gray-300 rounded-lg shadow-sm"
                                    required
                                >
                                    <option value="">Select a skill...</option>
                                    {userTeachingSkills.map((us) => (
                                        <option key={us.id} value={us.skill.id}>
                                            {us.skill.icon} {us.skill.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Skill You Want to Learn
                                </label>
                                <select
                                    value={data.skill_wanted}
                                    onChange={(e) => setData('skill_wanted', e.target.value)}
                                    className="w-full border-gray-300 rounded-lg shadow-sm"
                                    required
                                >
                                    <option value="">Select a skill...</option>
                                    {selectedUser.teaching_skills.map((us) => (
                                        <option key={us.id} value={us.skill.id}>
                                            {us.skill.icon} {us.skill.name}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <div className="mb-4">
                                <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Message (Optional)
                                </label>
                                <textarea
                                    value={data.message}
                                    onChange={(e) => setData('message', e.target.value)}
                                    className="w-full border-gray-300 rounded-lg shadow-sm"
                                    rows="3"
                                    placeholder="Introduce yourself..."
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
                                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                                >
                                    {processing ? 'Sending...' : 'Send Request'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </AuthenticatedLayout>
    );
}
