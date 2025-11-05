import data from '../data/data.json'

function ContactInfo() {
  const socialLinks = [
    {
      name: 'Medium',
      url: data.social.medium,
      icon: '📝',
      description: 'Read my technical articles and thought leadership'
    },
    {
      name: 'Twitter',
      url: data.social.twitter,
      icon: '🐦',
      description: 'Follow me for tech insights and updates'
    },
    {
      name: 'GitHub',
      url: data.social.github,
      icon: '💻',
      description: 'Check out my open-source contributions'
    }
  ]

  return (
    <>
      <h1 className="text-4xl font-bold mb-8">Contact Info</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
        <p className="text-lg leading-relaxed mb-4">
          {data.contact.availability}
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Connect With Me</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {socialLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white border-2 border-gray-200 p-6 rounded-lg hover:border-blue-600 hover:shadow-lg transition-all"
            >
              <div className="text-4xl mb-3">{link.icon}</div>
              <h3 className="text-xl font-semibold mb-2">{link.name}</h3>
              <p className="text-gray-600 text-sm">{link.description}</p>
            </a>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">Topics I'm Passionate About</h2>
        <div className="bg-blue-50 p-6 rounded-lg">
          <ul className="space-y-2">
            {data.contact.preferredTopics.map((topic, index) => (
              <li key={index} className="flex items-start">
                <span className="text-blue-600 mr-2">▸</span>
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">Professional Profile</h2>
        <div className="bg-gray-50 p-6 rounded-lg">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <p className="text-gray-600 text-sm mb-1">Current Role</p>
              <p className="font-semibold text-lg">{data.personal.title}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Company</p>
              <p className="font-semibold text-lg">{data.personal.company}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Location</p>
              <p className="font-semibold text-lg">{data.personal.location}</p>
            </div>
            <div>
              <p className="text-gray-600 text-sm mb-1">Focus</p>
              <p className="font-semibold text-lg">{data.personal.tagline}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactInfo
