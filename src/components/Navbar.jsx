import { useState } from 'react';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="fixed w-full z-50 top-0 start-0 border-b border-gray-200 dark:border-gray-800 bg-background-light/80 dark:bg-background-dark/80 glass-nav">
            <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                <a className="flex items-center space-x-3 rtl:space-x-reverse" href="#">
                    <span className="self-center text-2xl font-bold whitespace-nowrap dark:text-white">
                        Tanjil<span className="text-primary">.</span>
                    </span>
                </a>
                <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                    <button
                        className="text-gray-900 bg-primary hover:bg-primary-hover focus:ring-4 focus:outline-none focus:ring-lime-200 font-medium rounded-full text-sm px-6 py-2.5 text-center dark:text-black dark:focus:ring-lime-900 font-bold transition-all transform hover:scale-105"
                        type="button"
                    >
                        Download CV
                    </button>
                    <button
                        aria-controls="navbar-sticky"
                        aria-expanded={isMenuOpen}
                        className="inline-flex items-center p-2 w-10 h-10 justify-center text-sm text-gray-500 rounded-lg md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                        type="button"
                    >
                        <span className="sr-only">Open main menu</span>
                        <svg
                            aria-hidden="true"
                            className="w-5 h-5"
                            fill="none"
                            viewBox="0 0 17 14"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M1 1h15M1 7h15M1 13h15"
                                stroke="currentColor"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                            ></path>
                        </svg>
                    </button>
                </div>
                <div
                    className={`items-center justify-between w-full md:flex md:w-auto md:order-1 ${isMenuOpen ? 'block' : 'hidden'}`}
                    id="navbar-sticky"
                >
                    <ul className="flex flex-col p-4 md:p-0 mt-4 font-medium border border-gray-100 rounded-lg bg-gray-50 md:space-x-8 rtl:space-x-reverse md:flex-row md:mt-0 md:border-0 md:bg-transparent dark:bg-gray-800 md:dark:bg-transparent dark:border-gray-700">
                        <li>
                            <a
                                aria-current="page"
                                className="block py-2 px-3 text-black bg-primary rounded md:bg-transparent md:text-primary md:p-0 font-bold"
                                href="#"
                            >
                                Home
                            </a>
                        </li>
                        <li>
                            <a
                                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-primary md:p-0 dark:text-white dark:hover:text-primary dark:hover:bg-gray-700 dark:border-gray-700 transition-colors"
                                href="#about"
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a
                                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-primary md:p-0 dark:text-white dark:hover:text-primary dark:hover:bg-gray-700 dark:border-gray-700 transition-colors"
                                href="#skills"
                            >
                                Skills
                            </a>
                        </li>
                        <li>
                            <a
                                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-primary md:p-0 dark:text-white dark:hover:text-primary dark:hover:bg-gray-700 dark:border-gray-700 transition-colors"
                                href="#projects"
                            >
                                Projects
                            </a>
                        </li>
                        <li>
                            <a
                                className="block py-2 px-3 text-gray-900 rounded hover:bg-gray-100 md:hover:bg-transparent md:hover:text-primary md:p-0 dark:text-white dark:hover:text-primary dark:hover:bg-gray-700 dark:border-gray-700 transition-colors"
                                href="#contact"
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
