import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    const categories = [
        { icon: '💻', name: 'Technology', color: 'bg-blue-100 text-blue-700' },
        { icon: '🎵', name: 'Music', color: 'bg-purple-100 text-purple-700' },
        { icon: '🌍', name: 'Languages', color: 'bg-green-100 text-green-700' },
        { icon: '🎨', name: 'Creative', color: 'bg-pink-100 text-pink-700' },
        { icon: '💼', name: 'Business', color: 'bg-yellow-100 text-yellow-700' },
        { icon: '🏃', name: 'Lifestyle', color: 'bg-orange-100 text-orange-700' },
        { icon: '📚', name: 'Academic', color: 'bg-indigo-100 text-indigo-700' },
    ];

    const testimonials = [
        {
            name: 'Sarah Chen',
            skill: 'Learned Guitar',
            quote: 'I taught Python to a musician and learned guitar in return. Best exchange ever! Saved me RM2000 on lessons.',
            avatar: 'S',
        },
        {
            name: 'Ahmad Rizal',
            skill: 'Learned Photography',
            quote: 'As a web developer, I exchanged my React skills for photography lessons. Now I shoot my own product photos!',
            avatar: 'A',
        },
        {
            name: 'Priya Sharma',
            skill: 'Learned Mandarin',
            quote: 'I teach yoga and wanted to learn Mandarin. Found a perfect match within a week. The credit system is brilliant!',
            avatar: 'P',
        },
    ];

    return (
        <React.Fragment>
            <Head title="SkillSwap - Exchange Skills, Not Money" />
            
            <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
                {/* Navigation */}
                <nav className="bg-white/80 backdrop-blur-md fixed w-full z-50 shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between h-16 items-center">
                            <div className="flex items-center space-x-2">
                                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">S</span>
                                </div>
                                <span className="font-bold text-xl text-gray-800">SkillSwap</span>
                            </div>
                            
                            <div className="flex items-center space-x-4">
                                {auth.user ? (
                                    <Link
                                        href={route('dashboard')}
                                        className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition font-medium"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <React.Fragment>
                                        <Link
                                            href={route('login')}
                                            className="text-gray-600 hover:text-gray-900 font-medium"
                                        >
                                            Log in
                                        </Link>
                                        <Link
                                            href={route('register')}
                                            className="bg-indigo-600 text-white px-6 py-2 rounded-full hover:bg-indigo-700 transition font-medium"
                                        >
                                            Get Started
                                        </Link>
                                    </React.Fragment>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero Section */}
                <section className="pt-32 pb-20 px-4">
                    <div className="max-w-7xl mx-auto text-center">
                        <div className="inline-block mb-6 px-4 py-2 bg-indigo-100 rounded-full">
                            <span className="text-indigo-700 font-medium">Join 1000+ skill swappers</span>
                        </div>
                        
                        <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 leading-tight">
                            Exchange Skills,
                            <br />
                            <span className="bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                                Not Money
                            </span>
                        </h1>
                        
                        <p className="text-xl text-gray-600 mb-10 max-w-2xl mx-auto">
                            Learn guitar from someone who wants to learn coding. 
                            Teach photography to someone who can teach you a new language. 
                            Fair exchange, zero cost.
                        </p>
                        
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Link
                                href={route('register')}
                                className="bg-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-indigo-700 transition shadow-lg shadow-indigo-200"
                            >
                                Start Swapping Skills
                            </Link>
                            <a
                                href="#how-it-works"
                                className="bg-white text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:bg-gray-50 transition border border-gray-200"
                            >
                                How It Works
                            </a>
                        </div>

                        {/* Stats */}
                        <div className="mt-16 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
                            <div>
                                <div className="text-4xl font-bold text-indigo-600">500+</div>
                                <div className="text-gray-500">Active Users</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-purple-600">1,200+</div>
                                <div className="text-gray-500">Skills Exchanged</div>
                            </div>
                            <div>
                                <div className="text-4xl font-bold text-pink-600">50+</div>
                                <div className="text-gray-500">Skill Categories</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* How It Works */}
                <section id="how-it-works" className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">How SkillSwap Works</h2>
                            <p className="text-xl text-gray-600">Three simple steps to start learning</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            <div className="text-center p-8">
                                <div className="w-20 h-20 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <span className="text-4xl">📝</span>
                                </div>
                                <h3 className="text-xl font-semibold mb-3">1. List Your Skills</h3>
                                <p className="text-gray-600">
                                    Add skills you can teach and skills you want to learn. Be specific about your expertise level.
                                </p>
                            </div>

                            <div className="text-center p-8">
                                <div className="w-20 h-20 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <span className="text-4xl">🤝</span>
                                </div>
                                <h3 className="text-xl font-semibold mb-3">2. Find Your Match</h3>
                                <p className="text-gray-600">
                                    Our algorithm finds people with complementary skills. You teach them, they teach you!
                                </p>
                            </div>

                            <div className="text-center p-8">
                                <div className="w-20 h-20 bg-pink-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                                    <span className="text-4xl">🎓</span>
                                </div>
                                <h3 className="text-xl font-semibold mb-3">3. Start Learning</h3>
                                <p className="text-gray-600">
                                    Schedule sessions, meet online or in-person, and exchange knowledge. Rate each other after.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Skill Categories */}
                <section className="py-20 bg-gradient-to-br from-indigo-50 to-purple-50">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">Popular Skill Categories</h2>
                            <p className="text-xl text-gray-600">Discover what you can learn and teach</p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4">
                            {categories.map((cat) => (
                                <div key={cat.name} className={`${cat.color} rounded-2xl p-6 text-center hover:scale-105 transition cursor-pointer`}>
                                    <div className="text-4xl mb-2">{cat.icon}</div>
                                    <div className="font-semibold">{cat.name}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials */}
                <section className="py-20 bg-white">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="text-center mb-16">
                            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Users Say</h2>
                            <p className="text-xl text-gray-600">Real stories from real skill swappers</p>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8">
                            {testimonials.map((testimonial) => (
                                <div key={testimonial.name} className="bg-gray-50 rounded-2xl p-8">
                                    <div className="flex items-center mb-4">
                                        <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold">
                                            {testimonial.avatar}
                                        </div>
                                        <div className="ml-4">
                                            <div className="font-semibold">{testimonial.name}</div>
                                            <div className="text-sm text-indigo-600">{testimonial.skill}</div>
                                        </div>
                                    </div>
                                    <p className="text-gray-600 italic">{testimonial.quote}</p>
                                    <div className="mt-4 text-yellow-500">★★★★★</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-gradient-to-r from-indigo-600 to-purple-600">
                    <div className="max-w-4xl mx-auto text-center px-4">
                        <h2 className="text-4xl font-bold text-white mb-6">
                            Ready to Start Your Skill Exchange Journey?
                        </h2>
                        <p className="text-xl text-indigo-100 mb-10">
                            Join thousands of learners and teachers. Your next skill is just a swap away.
                        </p>
                        <Link
                            href={route('register')}
                            className="inline-block bg-white text-indigo-600 px-10 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition shadow-xl"
                        >
                            Create Free Account
                        </Link>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 text-gray-400 py-12">
                    <div className="max-w-7xl mx-auto px-4">
                        <div className="flex flex-col md:flex-row justify-between items-center">
                            <div className="flex items-center space-x-2 mb-4 md:mb-0">
                                <div className="w-10 h-10 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-xl">S</span>
                                </div>
                                <span className="font-bold text-xl text-white">SkillSwap</span>
                            </div>
                            <div className="text-sm">
                                2026 SkillSwap. Built for learners everywhere.
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </React.Fragment>
    );
}
