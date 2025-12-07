
const Projects = () => {
  return (
    <section
      className="py-24 bg-background-light dark:bg-background-dark"
      id="projects"
    >
      <div className="max-w-screen-xl mx-auto px-4">
        <div className="mb-12">
          <span className="inline-block py-1 px-3 rounded-full bg-gray-200 dark:bg-gray-800 text-xs font-semibold uppercase tracking-wider text-gray-600 dark:text-gray-300 mb-4">
            ● My Projects
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white max-w-2xl">
            Showcasing my <span className="text-primary">creative work</span>
          </h2>
          <p className="mt-4 text-gray-600 dark:text-gray-400">
            Projects I've built while learning web development
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <ProjectCard
            title="The Book Haven"
            image="https://i.ibb.co.com/jvX9c0vm/Hero-3.jpg"
            description="The Book Haven, a full-stack digital library web application where book enthusiasts can explore a vast collection of books, add their favorites, manage personal libraries, and engage with a community of readers."
            tags={["React", "Firebase", "Tailwind"]}
            code="https://github.com/tanjil37/Assignment-10-Client-Site"
            demo="https://nimble-croissant-cfd9fb.netlify.app/"
          />
          <ProjectCard
            title="GreenNest"
            image="https://i.ibb.co.com/QjQG3pFY/hero-3.jpg"
            description="A modern and elegant React-based indoor plant shop where users can browse plants, read care tips, add items to cart, and purchase online."
            tags={["React", "API", "CSS"]}
            //imgWrapperClass="bg-emerald-900"
            code="https://github.com/tanjil37/Assignment-09"
            demo="https://classy-pixie-bdcf1e.netlify.app/"
          />
          <ProjectCard
            title="Hero.io"
            image="https://i.ibb.co.com/7xK7vFvh/Screenshot-13.png"
            description="HERO.IO is a modern React-based web application that showcases all applications developed by the team. It provides a smooth, interactive UI to browse, search, and explore apps with detailed information and installation features."
            tags={["React", "Chart.js", "LocalStorage"]}
            //imgWrapperClass="bg-rose-900"
            code="https://github.com/tanjil37/Assignment-8-Hero-Apps"
            demo="https://hero-app137.surge.sh/"
          />
        </div>
        <div className="flex justify-center mt-8 gap-2">
          <button className="w-3 h-3 rounded-full bg-primary"></button>
          <button className="w-3 h-3 rounded-full bg-gray-300 dark:bg-gray-700"></button>
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({
  title,
  image,
  description,
  tags,
  imgWrapperClass = "",
  code,
  demo,
}) => (
  <div className="group bg-card-light dark:bg-card-dark rounded-3xl overflow-hidden shadow-lg border border-gray-200 dark:border-gray-800 hover:border-primary/30 transition-all duration-300 hover:-translate-y-2">
    <div className={`relative h-48 overflow-hidden ${imgWrapperClass}`}>
      <div className="absolute inset-0 bg-gray-800 opacity-20 group-hover:opacity-10 transition-opacity z-10"></div>
      {/* Use a div wrapper for image if needed for background color effect like in original code (bg-rose-900 etc)
           The logic in original code was slightly different per card, but this is close enough.
           I'll add opacity-60 wrapper if it's the restaurant or hotline app based on structure,
           or just keep it simple. The original code used specific bg colors for some cards.
       */}
      <div
        className={`w-full h-full flex items-center justify-center ${
          imgWrapperClass ? "opacity-60" : ""
        }`}
      >
        <img
          alt={title}
          className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
          src={image}
        />
      </div>
      <div className="absolute bottom-4 left-4 z-20">
        <h3 className="text-xl font-bold text-white drop-shadow-md">{title}</h3>
      </div>
    </div>
    <div className="p-6">
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 line-clamp-3">
        {description}
      </p>
      <div className="flex flex-wrap gap-2 mb-6">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-300 rounded"
          >
            {tag}
          </span>
        ))}
      </div>
      <div className="flex gap-4">
        <a
          className="flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"
          href={code}
          target="_blank"
        >
          <i className="fab fa-github"></i> Code
        </a>
        <a
          className="flex items-center gap-2 px-4 py-2 text-sm font-bold text-black bg-primary rounded-full hover:bg-primary-hover transition-colors"
          href={demo}
          target="_blank"
          rel="noopener noreferrer"
        >
          <i className="fas fa-external-link-alt"></i> Demo
        </a>
      </div>
    </div>
  </div>
);

export default Projects;
