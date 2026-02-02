import { Head, Link } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';

export default function SkillsIndex({ auth, skills }) {
    const categories = Object.keys(skills);

    return (
        <AuthenticatedLayout
            user={auth?.user}
            header={<h2 className="font-semibold text-xl text-gray-800 leading-tight">Browse Skills</h2>}
        >
            <Head title="Browse Skills" />

            <div className="py-12">
                <div className="max-w-7xl mx-auto sm:px-6 lg:px-8">
                    <div className="bg-white overflow-hidden shadow-sm sm:rounded-lg p-6">
                        <p className="text-gray-600 mb-6">
                            Explore skills available for exchange. Add skills you can teach or want to learn from{' '}
                            <Link href={route('my-skills.index')} className="text-indigo-600 hover:underline">
                                My Skills
                            </Link>
                            .
                        </p>

                        {categories.map((category) => (
                            <div key={category} className="mb-8">
                                <h3 className="text-lg font-semibold text-gray-800 mb-4 border-b pb-2">
                                    {category}
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                    {skills[category].map((skill) => (
                                        <div
                                            key={skill.id}
                                            className="bg-gray-50 rounded-lg p-4 text-center hover:bg-gray-100 transition cursor-pointer"
                                        >
                                            <div className="text-3xl mb-2">{skill.icon}</div>
                                            <div className="text-sm font-medium text-gray-700">{skill.name}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
