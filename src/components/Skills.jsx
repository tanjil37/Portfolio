import React from 'react';

const Skills = () => {
    return (
        <section className="py-24 bg-gray-50 dark:bg-[#0E1518]" id="skills">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="mb-12">
                    <span className="inline-block py-1 px-3 rounded-full bg-gray-200 dark:bg-gray-800 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-4">
                        ● My Skills
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white max-w-2xl">
                        Design, develop, deliver: my <span className="text-primary">essential gear</span>
                    </h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {/* React */}
                    <SkillCard
                        icon={<i className="fab fa-react"></i>}
                        iconColor="text-cyan-400"
                        name="React.js"
                        percent="85"
                    />
                    {/* Next.js */}
                    <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center text-white text-2xl font-bold">
                                    N
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">Next.js</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Proficiency</p>
                                </div>
                            </div>
                            <span className="text-primary font-bold text-xl">75%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                            <div className="bg-primary h-1.5 rounded-full" style={{ width: '75%' }}></div>
                        </div>
                    </div>
                    {/* JavaScript */}
                    <SkillCard
                        icon={<i className="fab fa-js-square"></i>}
                        iconColor="text-yellow-400"
                        name="JavaScript"
                        percent="90"
                    />
                    {/* Node.js */}
                    <SkillCard
                        icon={<i className="fab fa-node-js"></i>}
                        iconColor="text-green-500"
                        name="Node.js"
                        percent="80"
                    />
                    {/* MongoDB */}
                    <SkillCard
                        icon={<i className="fas fa-leaf"></i>}
                        iconColor="text-green-400"
                        name="MongoDB"
                        percent="75"
                    />
                    {/* Tailwind CSS */}
                    <SkillCard
                        icon={<i className="fas fa-wind"></i>}
                        iconColor="text-cyan-300"
                        name="Tailwind CSS"
                        percent="95"
                    />
                    {/* HTML & CSS */}
                    <SkillCard
                        icon={<i className="fab fa-html5"></i>}
                        iconColor="text-orange-500"
                        name="HTML & CSS"
                        percent="95"
                    />
                    {/* Express.js */}
                    <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center text-gray-400 text-2xl font-bold">
                                    ex
                                </div>
                                <div>
                                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">Express.js</h4>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Proficiency</p>
                                </div>
                            </div>
                            <span className="text-primary font-bold text-xl">70%</span>
                        </div>
                        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
                            <div className="bg-primary h-1.5 rounded-full" style={{ width: '70%' }}></div>
                        </div>
                    </div>
                    {/* Git & GitHub */}
                    <SkillCard
                        icon={<i className="fab fa-git-alt"></i>}
                        iconColor="text-orange-600"
                        name="Git & GitHub"
                        percent="85"
                    />
                </div>
            </div>
        </section>
    );
};

const SkillCard = ({ icon, iconColor, name, percent }) => (
    <div className="bg-card-light dark:bg-card-dark p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors">
        <div className="flex justify-between items-start mb-4">
            <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-lg bg-gray-800 flex items-center justify-center ${iconColor} text-2xl`}>
                    {icon}
                </div>
                <div>
                    <h4 className="font-bold text-lg text-gray-900 dark:text-white">{name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Proficiency</p>
                </div>
            </div>
            <span className="text-primary font-bold text-xl">{percent}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5 mt-2">
            <div className="bg-primary h-1.5 rounded-full" style={{ width: `${percent}%` }}></div>
        </div>
    </div>
);

export default Skills;
