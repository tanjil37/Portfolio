import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-gray-100 dark:bg-[#0B1215] border-t border-gray-200 dark:border-gray-800 pt-16 pb-8">
            <div className="max-w-screen-xl mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="md:col-span-2">
                        <a className="flex items-center space-x-3 mb-4" href="#">
                            <span className="self-center text-2xl font-bold whitespace-nowrap dark:text-white">
                                Tanjil<span className="text-primary">.</span>
                            </span>
                        </a>
                        <p className="text-gray-600 dark:text-gray-400 text-sm max-w-sm mb-6">
                            Fresh graduate passionate about creating beautiful web experiences. Let's build something amazing together!
                        </p>
                        <div className="flex space-x-4">
                            <a
                                className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-black transition-colors"
                                href="https://github.com/tanjil37"
                                target='_blank'
                            >
                                <i className="fab fa-github text-sm"></i>
                            </a>
                            <a
                                className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-black transition-colors"
                                href="https://www.linkedin.com/in/tanjilul-islam/"
                                target='_blank'
                            >
                                <i className="fab fa-linkedin-in text-sm"></i>
                            </a>
                            <a
                                className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-black transition-colors"
                                href="#"
                            >
                                <i className="fab fa-twitter text-sm"></i>
                            </a>
                            <a
                                className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-primary hover:text-black transition-colors"
                                href="#"
                            >
                                <i className="fas fa-envelope text-sm"></i>
                            </a>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Quick Links</h3>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li>
                                <a className="hover:text-primary transition-colors" href="#">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#about">
                                    About
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#skills">
                                    Skills
                                </a>
                            </li>
                            <li>
                                <a className="hover:text-primary transition-colors" href="#projects">
                                    Projects
                                </a>
                            </li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Contact</h3>
                        <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
                            <li>Bohoddarhat, Chattogram</li>
                            <li>tanjilulislam37@gmail.com</li>
                            <li>+880 1815-198037</li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-gray-200 dark:border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 dark:text-gray-500">
                    <p>Copyright © 2025 Tanjil. All rights reserved.</p>
                    <p className="mt-2 md:mt-0 flex items-center">
                        Made with <i className="fas fa-heart text-primary mx-1"></i> by Tanjil
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
