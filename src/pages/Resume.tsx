import { jsPDF } from 'jspdf'
import data from '../data/data.json'

function Resume() {
  const generatePDF = () => {
    const doc = new jsPDF()

    // Title
    doc.setFontSize(24)
    doc.text(data.personal.name, 20, 20)

    doc.setFontSize(14)
    doc.text(`${data.personal.title} at ${data.personal.company}`, 20, 30)
    doc.text(data.personal.location, 20, 37)

    // About section
    doc.setFontSize(16)
    doc.text('About', 20, 50)
    doc.setFontSize(11)
    const aboutLines = doc.splitTextToSize(data.about.description, 170)
    doc.text(aboutLines, 20, 58)

    let yPosition = 58 + (aboutLines.length * 5) + 10

    // Experience section
    doc.setFontSize(16)
    doc.text('Experience', 20, yPosition)
    yPosition += 8
    doc.setFontSize(11)
    const expLines = doc.splitTextToSize(data.experience.summary, 170)
    doc.text(expLines, 20, yPosition)
    yPosition += (expLines.length * 5) + 10

    // Technologies
    doc.setFontSize(14)
    doc.text('Backend Technologies', 20, yPosition)
    yPosition += 7
    doc.setFontSize(10)
    doc.text(data.experience.technologies.backend.join(', '), 20, yPosition)
    yPosition += 10

    doc.setFontSize(14)
    doc.text('Frontend Technologies', 20, yPosition)
    yPosition += 7
    doc.setFontSize(10)
    doc.text(data.experience.technologies.frontend.join(', '), 20, yPosition)
    yPosition += 10

    doc.setFontSize(14)
    doc.text('Specializations', 20, yPosition)
    yPosition += 7
    doc.setFontSize(10)
    const specs = doc.splitTextToSize(data.experience.technologies.specializations.join(', '), 170)
    doc.text(specs, 20, yPosition)
    yPosition += (specs.length * 5) + 10

    // Contact
    if (yPosition > 250) {
      doc.addPage()
      yPosition = 20
    }
    doc.setFontSize(16)
    doc.text('Contact', 20, yPosition)
    yPosition += 8
    doc.setFontSize(11)
    doc.text(`Medium: ${data.social.medium}`, 20, yPosition)
    yPosition += 6
    doc.text(`Twitter: ${data.social.twitter}`, 20, yPosition)
    yPosition += 6
    doc.text(`GitHub: ${data.social.github}`, 20, yPosition)

    doc.save(`${data.personal.name.replace(' ', '_')}_Resume.pdf`)
  }

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold">Resume</h1>
        <button
          onClick={generatePDF}
          className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-colors"
        >
          Download PDF
        </button>
      </div>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">{data.personal.name}</h2>
        <p className="text-xl text-gray-700 mb-2">{data.personal.title} at {data.personal.company}</p>
        <p className="text-gray-600 mb-4">{data.personal.location}</p>
        <p className="italic text-gray-700">{data.personal.tagline}</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Professional Summary</h2>
        <p className="text-lg leading-relaxed">{data.about.description}</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Experience & Expertise</h2>
        <p className="text-lg leading-relaxed mb-6">{data.experience.summary}</p>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Backend Technologies</h3>
            <ul className="space-y-2">
              {data.experience.technologies.backend.map((tech, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Frontend Technologies</h3>
            <ul className="space-y-2">
              {data.experience.technologies.frontend.map((tech, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  {tech}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Tools & Platforms</h3>
            <ul className="space-y-2">
              {data.experience.technologies.tools.map((tool, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  {tool}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-gray-50 p-4 rounded-lg">
            <h3 className="text-xl font-semibold mb-3">Specializations</h3>
            <ul className="space-y-2">
              {data.experience.technologies.specializations.map((spec, index) => (
                <li key={index} className="flex items-center">
                  <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                  {spec}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Interests</h2>
        <div className="flex flex-wrap gap-2">
          {data.about.interests.map((interest, index) => (
            <span
              key={index}
              className="bg-blue-100 text-blue-800 px-4 py-2 rounded-full"
            >
              {interest}
            </span>
          ))}
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Recent Publications</h2>
        <div className="space-y-6">
          {data.writing.recentArticles.map((article, index) => (
            <div key={index} className="border-l-4 border-blue-600 pl-4 py-2">
              <h3 className="text-lg font-semibold">{article.title}</h3>
              <p className="text-sm text-gray-600 mt-1">{article.date}</p>
              <p className="mt-2">{article.description}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export default Resume
