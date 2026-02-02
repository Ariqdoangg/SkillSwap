import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import {
    GraduationCap, BookOpen, Plus, X, Sparkles, Trash2
} from 'lucide-react';

function AddSkillModal({ show, onClose, type, availableSkills = [] }) {
    const { data, setData, post, processing, reset } = useForm({
        skill_id: '',
        level: 'beginner',
        type: type,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('skills.store'), {
            onSuccess: () => {
                reset();
                onClose();
            },
        });
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="fixed inset-0 bg-black/30 backdrop-blur-sm" onClick={onClose} />
            <div className="relative bg-white rounded-2xl shadow-elevated w-full max-w-md p-6 animate-scale-in">
                <div className="flex items-center justify-between mb-5">
                    <h3 className="text-lg font-semibold text-neutral-900">
                        {type === 'teach' ? 'Add Skill to Teach' : 'Add Skill to Learn'}
                    </h3>
                    <button onClick={onClose} className="p-1.5 hover:bg-neutral-100 rounded-lg transition-colors">
                        <X size={18} className="text-neutral-400" />
                    </button>
                </div>

                <form onSubmit={submit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1.5">Skill</label>
                        <select
                            value={data.skill_id}
                            onChange={(e) => setData('skill_id', e.target.value)}
                            className="w-full rounded-xl border-neutral-200 focus:border-brand-500 focus:ring-brand-500/20 text-sm py-2.5"
                        >
                            <option value="">Select a skill...</option>
                            {availableSkills.map((skill) => (
                                <option key={skill.id} value={skill.id}>{skill.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-1.5">Level</label>
                        <div className="grid grid-cols-3 gap-2">
                            {['beginner', 'intermediate', 'advanced'].map((level) => (
                                <button
                                    key={level}
                                    type="button"
                                    onClick={() => setData('level', level)}
                                    className={`
                                        py-2.5 rounded-xl text-sm font-medium capitalize transition-all duration-200
                                        ${data.level === level
                                            ? 'bg-brand-600 text-white shadow-glow-brand'
                                            : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                                        }
                                    `}
                                >
                                    {level}
                                </button>
                            ))}
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={processing || !data.skill_id}
                        className="w-full py-3 bg-gradient-to-r from-brand-600 to-violet-600 text-white rounded-xl font-semibold text-sm shadow-glow-brand hover:shadow-xl transition-all duration-300 hover:-translate-y-0.5 disabled:opacity-50"
                    >
                        {processing ? 'Adding...' : 'Add Skill'}
                    </button>
                </form>
            </div>
        </div>
    );
}

function SkillCard({ skill, onRemove }) {
    return (
        <div className="group flex items-center justify-between bg-white/80 rounded-xl px-4 py-3 border border-neutral-100 hover:border-neutral-200 transition-all duration-200">
            <div className="flex items-center gap-3">
                <span className="text-sm font-medium text-neutral-800">{skill.name}</span>
                {skill.level && (
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-brand-50 text-brand-600 font-medium capitalize">
                        {skill.level}
                    </span>
                )}
            </div>
            {onRemove && (
                <button
                    onClick={() => onRemove(skill.id)}
                    className="opacity-0 group-hover:opacity-100 p-1.5 hover:bg-danger-50 rounded-lg transition-all duration-200"
                >
                    <Trash2 size={14} className="text-danger-500" />
                </button>
            )}
        </div>
    );
}

export default function Index({ teachSkills = [], learnSkills = [], availableSkills = [] }) {
    const [showModal, setShowModal] = useState(false);
    const [modalType, setModalType] = useState('teach');

    const openModal = (type) => {
        setModalType(type);
        setShowModal(true);
    };

    const removeSkill = (id) => {
        router.delete(route('skills.destroy', id));
    };

    return (
        <AuthenticatedLayout>
            <Head title="My Skills" />

            <div className="space-y-8 animate-fade-in">
                {/* Header */}
                <div>
                    <div className="flex items-center gap-2">
                        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 tracking-tight">My Skills</h1>
                        <Sparkles size={24} className="text-brand-500" />
                    </div>
                    <p className="text-neutral-500 mt-1">Manage your teaching and learning skills</p>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    {/* Teach */}
                    <div className="rounded-2xl border border-neutral-200/60 shadow-card overflow-hidden">
                        <div className="bg-gradient-to-r from-emerald-500 to-teal-500 px-6 py-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                                        <GraduationCap size={20} className="text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-white">Skills I Can Teach</h2>
                                        <p className="text-sm text-white/70">{teachSkills.length} skills</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => openModal('teach')}
                                    className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-xl text-sm font-semibold text-emerald-700 hover:bg-emerald-50 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                                >
                                    <Plus size={16} />
                                    Add Skill
                                </button>
                            </div>
                        </div>
                        <div className="p-5 bg-gradient-to-b from-emerald-50/30 to-white space-y-2">
                            {teachSkills.length > 0 ? (
                                teachSkills.map((skill) => (
                                    <SkillCard key={skill.id} skill={skill} onRemove={removeSkill} />
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <GraduationCap size={32} className="mx-auto text-neutral-300 mb-2" />
                                    <p className="text-sm text-neutral-400">No teaching skills yet</p>
                                    <button
                                        onClick={() => openModal('teach')}
                                        className="mt-3 text-sm text-brand-600 font-medium hover:underline"
                                    >
                                        Add your first skill
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Learn */}
                    <div className="rounded-2xl border border-neutral-200/60 shadow-card overflow-hidden">
                        <div className="bg-gradient-to-r from-violet-500 to-purple-600 px-6 py-4">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
                                        <BookOpen size={20} className="text-white" />
                                    </div>
                                    <div>
                                        <h2 className="text-lg font-bold text-white">Skills I Want to Learn</h2>
                                        <p className="text-sm text-white/70">{learnSkills.length} skills</p>
                                    </div>
                                </div>
                                <button
                                    onClick={() => openModal('learn')}
                                    className="flex items-center gap-1.5 px-4 py-2 bg-white rounded-xl text-sm font-semibold text-violet-700 hover:bg-violet-50 transition-all duration-200 shadow-sm hover:shadow-md hover:-translate-y-0.5"
                                >
                                    <Plus size={16} />
                                    Add Skill
                                </button>
                            </div>
                        </div>
                        <div className="p-5 bg-gradient-to-b from-violet-50/30 to-white space-y-2">
                            {learnSkills.length > 0 ? (
                                learnSkills.map((skill) => (
                                    <SkillCard key={skill.id} skill={skill} onRemove={removeSkill} />
                                ))
                            ) : (
                                <div className="text-center py-8">
                                    <BookOpen size={32} className="mx-auto text-neutral-300 mb-2" />
                                    <p className="text-sm text-neutral-400">No learning skills yet</p>
                                    <button
                                        onClick={() => openModal('learn')}
                                        className="mt-3 text-sm text-brand-600 font-medium hover:underline"
                                    >
                                        Add your first skill
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <AddSkillModal
                show={showModal}
                onClose={() => setShowModal(false)}
                type={modalType}
                availableSkills={availableSkills}
            />
        </AuthenticatedLayout>
    );
}
