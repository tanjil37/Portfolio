import React from 'react';

const Contact = () => {
    return (
        <section className="py-24 bg-gray-50 dark:bg-[#0E1518] relative overflow-hidden" id="contact">
            <div className="max-w-screen-xl mx-auto px-4 relative z-10">
                <div className="grid md:grid-cols-2 gap-16">
                    <div className="space-y-8">
                        <div className="inline-block py-1 px-3 rounded-full bg-gray-200 dark:bg-gray-800 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-300">
                            ● Contact Us
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white leading-tight">
                            Get in touch to discuss your <span className="text-primary">next project</span>
                        </h2>
                        <p className="text-lg text-gray-600 dark:text-gray-400">
                            Are you ready to take your project to the next level? Whether you're looking for a new website, a web application, or simply need advice.
                        </p>
                        <div className="space-y-6 pt-4">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-primary shrink-0">
                                    <span className="material-icons-outlined">location_on</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white">Address</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        Bohoddarhat,<br />
                                        Chattogram, Bangladesh
                                    </p>
                                </div>
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-primary shrink-0">
                                    <span className="material-icons-outlined">phone</span>
                                </div>
                                <div>
                                    <h4 className="font-bold text-gray-900 dark:text-white">Phone Number</h4>
                                    <p className="text-sm text-gray-600 dark:text-gray-400">
                                        +880 1815-198037
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="relative w-32 h-32 mt-8 animate-spin-slow">
                            <svg height="100%" viewBox="0 0 100 100" width="100%">
                                <defs>
                                    <path
                                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                                        id="circle"
                                    ></path>
                                </defs>
                                <text fill="#A3E635" fontSize="10" fontWeight="bold">
                                    <textPath xlinkHref="#circle">
                                        MY RESUME • MY RESUME • MY RESUME •
                                    </textPath>
                                </text>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-12 h-12 bg-card-light dark:bg-card-dark rounded-full flex items-center justify-center shadow-md">
                                    <span className="material-icons-outlined text-gray-900 dark:text-white">description</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-card-light dark:bg-card-dark p-8 rounded-3xl shadow-lg border border-gray-100 dark:border-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-400 mb-6">
                            Fill out the form below to connect with me. I'll get back to you soon to discuss your project or answer any questions.
                        </p>
                        <form className="space-y-4">
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block mb-2 text-xs font-medium text-gray-500 dark:text-gray-400" htmlFor="first-name">
                                        First Name
                                    </label>
                                    <input
                                        className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-3"
                                        id="first-name"
                                        placeholder="John"
                                        type="text"
                                    />
                                </div>
                                <div>
                                    <label className="block mb-2 text-xs font-medium text-gray-500 dark:text-gray-400" htmlFor="last-name">
                                        Last Name
                                    </label>
                                    <input
                                        className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-3"
                                        id="last-name"
                                        placeholder="Doe"
                                        type="text"
                                    />
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block mb-2 text-xs font-medium text-gray-500 dark:text-gray-400" htmlFor="email">
                                        Email
                                    </label>
                                    <input
                                        className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-3"
                                        id="email"
                                        placeholder="john@example.com"
                                        type="email"
                                    />
                                </div>
                                <div>
                                    <label className="block mb-2 text-xs font-medium text-gray-500 dark:text-gray-400" htmlFor="phone">
                                        Phone Number
                                    </label>
                                    <input
                                        className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-3"
                                        id="phone"
                                        placeholder="+880 XXXX-XXXXXX"
                                        type="tel"
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block mb-2 text-xs font-medium text-gray-500 dark:text-gray-400" htmlFor="message">
                                    Message
                                </label>
                                <textarea
                                    className="bg-gray-50 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 text-gray-900 dark:text-white text-sm rounded-lg focus:ring-primary focus:border-primary block w-full p-3"
                                    id="message"
                                    placeholder="Your message here..."
                                    rows="4"
                                ></textarea>
                            </div>
                            <button
                                className="w-full text-black bg-primary hover:bg-primary-hover focus:ring-4 focus:outline-none focus:ring-lime-300 dark:focus:ring-lime-900 font-bold rounded-full text-sm px-5 py-3 text-center transition-colors mt-2"
                                type="submit"
                            >
                                Submit Message
                            </button>
                        </form>
                    </div>
                </div>
                <div className="flex justify-center gap-4 mt-12">
                    <a
                        className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-white hover:bg-gray-800 hover:border-gray-800 transition-all"
                        href="https://github.com/tanjil37"
                        target='_blank'
                    >
                        <i className="fab fa-github"></i>
                    </a>
                    <a
                        className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-white hover:bg-blue-600 hover:border-blue-600 transition-all"
                        href="https://www.linkedin.com/in/tanjilul-islam/"
                        target='_blank'
                    >
                        <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a
                        className="w-10 h-10 rounded-full border border-gray-300 dark:border-gray-700 flex items-center justify-center text-gray-500 dark:text-gray-400 hover:text-white hover:bg-sky-500 hover:border-sky-500 transition-all"
                        href="#"
                    >
                        <i className="fab fa-twitter"></i>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default Contact;
