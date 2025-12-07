import React from 'react';

const Hero = () => {
    return (
        <section className="relative pt-32 pb-20 overflow-hidden">
            <div className="absolute inset-0 hero-glow z-0"></div>
            <div className="max-w-screen-xl mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-gray-600 dark:border-gray-700 bg-card-light dark:bg-gray-800 text-sm font-medium text-gray-600 dark:text-gray-300">
                            <span className="w-2 h-2 rounded-full bg-primary mr-2 animate-pulse"></span>
                            Available for opportunities
                        </div>
                        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-gray-900 dark:text-white leading-tight">
                            Hi, I'm <span className="text-primary">Tanjilul Islam</span><br />
                            Full-Stack Developer
                        </h1>
                        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg">
                            Fresh graduate passionate about creating beautiful web experiences.
                            Skilled in React, Node.js, and modern web technologies.
                        </p>
                        <div className="flex flex-wrap gap-4 pt-4">
                            <a
                                className="inline-flex justify-center items-center py-3 px-8 text-base font-bold text-center text-gray-900 rounded-full bg-primary hover:bg-primary-hover focus:ring-4 focus:ring-lime-300 dark:focus:ring-lime-900 transition-transform hover:scale-105"
                                href="#contact"
                            >
                                Get in Touch
                            </a>
                            <a
                                className="inline-flex justify-center items-center py-3 px-8 text-base font-medium text-center text-gray-900 dark:text-white rounded-full border border-gray-300 dark:border-gray-600 hover:bg-gray-100 dark:hover:bg-gray-800 focus:ring-4 focus:ring-gray-100 dark:focus:ring-gray-800 transition-all"
                                href="#projects"
                            >
                                View Work
                            </a>
                        </div>
                    </div>
                    <div className="relative flex justify-center md:justify-end">
                        <div className="relative w-72 h-72 md:w-96 md:h-96">
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full rounded-full border-2 border-gray-200 dark:border-gray-700 opacity-20 animate-[spin_10s_linear_infinite]"></div>
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full border border-gray-200 dark:border-gray-800 opacity-10"></div>
                            <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-card-light dark:border-gray-800 shadow-2xl bg-gray-200 dark:bg-gray-700">
                                <img
                                    alt="Tanjil Portrait"
                                    className="w-full h-full object-cover"
                                    src="https://i.ibb.co.com/8Ddff1bQ/Formal-pic.jpg"
                                />
                            </div>
                            <div className="absolute bottom-4 right-0 md:right-4 bg-card-light dark:bg-gray-800/90 backdrop-blur-sm p-3 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 flex items-center gap-3">
                                <div className="bg-primary/20 p-2 rounded-full">
                                    <span className="material-icons-outlined text-primary">work_outline</span>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Status</p>
                                    <p className="text-sm font-bold text-gray-900 dark:text-white">
                                        Ready to Work
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
