function Projects() {
  return (
    <section id="projects" className="py-20">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12 text-center">
          Projects
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold mb-4">
              Online Hotel Booking System
            </h3>

            <p className="text-gray-600 mb-4">
              Full-stack hotel booking platform with authentication
              and CRUD operations.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold mb-4">
              Food Blog
            </h3>

            <p className="text-gray-600 mb-4">
              MERN stack blogging platform where users can post
              and browse food recipes.
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="text-2xl font-bold mb-4">
              Job Portal Backend
            </h3>

            <p className="text-gray-600 mb-4">
              Backend REST APIs for managing jobs,
              applications, and employers.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
}

export default Projects;