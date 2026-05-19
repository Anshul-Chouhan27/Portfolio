function Skills() {
  return (
    <section id="skills" className="py-20 bg-white">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12 text-center">
          Skills
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <h3 className="text-2xl font-semibold mb-4">
              Frontend
            </h3>

            <ul className="space-y-2">
              <li>React.js</li>
              <li>JavaScript</li>
              <li>HTML</li>
              <li>CSS</li>
            </ul>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <h3 className="text-2xl font-semibold mb-4">
              Backend
            </h3>

            <ul className="space-y-2">
              <li>Node.js</li>
              <li>Express.js</li>
              <li>MongoDB</li>
              <li>REST API</li>
            </ul>
          </div>

          <div className="bg-gray-100 p-6 rounded-xl shadow">
            <h3 className="text-2xl font-semibold mb-4">
              Tools
            </h3>

            <ul className="space-y-2">
              <li>Git & GitHub</li>
              <li>Postman</li>
              <li>VS Code</li>
              <li>Render & Vercel</li>
            </ul>
          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;