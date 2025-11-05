import data from '../data/data.json'

function Home() {
  return (
    <>
      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">About Me</h2>
        <p className="text-lg leading-relaxed mb-4">
          {data.about.description}
        </p>
        <div className="mt-4">
          <h3 className="text-xl font-semibold mb-2">Interests</h3>
          <div className="flex flex-wrap gap-2">
            {data.about.interests.map((interest, index) => (
              <span
                key={index}
                className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Work Experience</h2>
        <p className="text-lg leading-relaxed mb-4">
          {data.experience.summary}
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div>
            <h3 className="text-xl font-semibold mb-2">Backend Technologies</h3>
            <ul className="list-disc list-inside space-y-1">
              {data.experience.technologies.backend.map((tech, index) => (
                <li key={index}>{tech}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Frontend Technologies</h3>
            <ul className="list-disc list-inside space-y-1">
              {data.experience.technologies.frontend.map((tech, index) => (
                <li key={index}>{tech}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Tools & Platforms</h3>
            <ul className="list-disc list-inside space-y-1">
              {data.experience.technologies.tools.map((tool, index) => (
                <li key={index}>{tool}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold mb-2">Specializations</h3>
            <ul className="list-disc list-inside space-y-1">
              {data.experience.technologies.specializations.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Writing & Thought Leadership</h2>
        <p className="text-lg mb-4">
          I regularly write about technical topics on <a href={data.social.medium} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Medium</a>, focusing on:
        </p>
        <ul className="list-disc list-inside space-y-1 mb-4">
          {data.writing.topics.map((topic, index) => (
            <li key={index}>{topic}</li>
          ))}
        </ul>

        <h3 className="text-xl font-semibold mb-3">Recent Articles</h3>
        <div className="space-y-4">
          {data.writing.recentArticles.map((article, index) => (
            <div key={index} className="border-l-4 border-blue-500 pl-4">
              <h4 className="font-semibold">{article.title}</h4>
              <p className="text-sm text-gray-600">{article.date}</p>
              <p className="text-sm mt-1">{article.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Home
