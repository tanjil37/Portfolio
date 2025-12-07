import React from 'react';

const About = () => {
    return (
        <section className="py-24 bg-background-light dark:bg-background-dark" id="about">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <div className="relative order-2 md:order-1">
                        <div className="absolute -top-10 -left-10 w-24 h-24 border border-gray-300 dark:border-gray-700 rounded-full opacity-50"></div>
                        <div className="absolute bottom-10 -right-10 w-16 h-16 border border-primary rounded-full opacity-50"></div>
                        <div className="absolute top-1/2 -left-16 w-3 h-3 bg-primary rounded-full"></div>
                        <div className="relative rounded-full overflow-hidden w-72 h-72 md:w-96 md:h-96 mx-auto border-8 border-gray-200 dark:border-card-dark shadow-2xl">
                            <img
                                alt="Tanjil Profile"
                                className="w-full h-full object-cover"
                                src="https://i.ibb.co.com/8Ddff1bQ/Formal-pic.jpg"
                            />
                        </div>
                    </div>
                    <div className="order-1 md:order-2 space-y-6">
                        <span className="inline-block py-1 px-3 rounded-full bg-gray-200 dark:bg-gray-800 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-2">
                            ● About Me
                        </span>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white">
                            Who is <span className="text-primary">Tanjil?</span>
                        </h2>
                        <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300">
                            "Helping businesses grow with creative web design and development solutions."
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                            Hi, I'm Tanjil, a passionate Full-Stack Developer who thrives on turning ideas into visually stunning realities. With a love for creativity and a meticulous eye for detail.
                        </p>
                        <div className="space-y-4 pt-4">
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-lg bg-card-light dark:bg-card-dark shadow-md flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                    <span className="material-icons-outlined">email</span>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Email Us At</p>
                                    <a
                                        className="font-bold text-gray-900 dark:text-white hover:text-primary transition-colors"
                                        href="mailto:tanjilulislam37@gmail.com"
                                    >
                                        tanjilulislam37@gmail.com
                                    </a>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 group">
                                <div className="w-12 h-12 rounded-lg bg-card-light dark:bg-card-dark shadow-md flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-black transition-colors">
                                    <span className="material-icons-outlined">phone</span>
                                </div>
                                <div>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Phone Number</p>
                                    <a
                                        className="font-bold text-gray-900 dark:text-white hover:text-primary transition-colors"
                                        href="tel:+8801815198037"
                                    >
                                        +880 1815-198037
                                    </a>
                                </div>
                            </div>
                        </div>
                        <div className="pt-6 flex items-center gap-8">
                            <div>
                                <span className="text-4xl font-extrabold text-primary">01+</span>
                                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Years Experience</p>
                            </div>
                            <a
                                className="inline-flex items-center gap-2 py-3 px-6 rounded-full bg-primary text-black font-bold hover:bg-primary-hover transition-transform hover:scale-105"
                                href="https://drive.google.com/file/d/1EHo5eSXuR7870Z-7FQF599zIDObanOIi/view?usp=sharing"
                                target="_blank"
                                rel="noreferrer"
                            >
                                My Resume
                                <span className="material-icons-outlined text-sm">arrow_forward</span>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
