function Home() {
  return (
    <div className="space-y-12">
      <section className="p-6 border-2 border-[#3A7CA5] rounded-lg bg-gray-800 bg-opacity-50">
        <h2 className="text-3xl font-bold text-[#3A7CA5] mb-4">About Me</h2>
        <p className="text-lg text-[#C0C0C0] leading-relaxed">
          I am a Principal Software Engineer at Zencity, a full-stack developer, and a data platform engineer with a passion for open-source software and automating processes.
          I care about software craftsmanship and strive to make a difference through my work.
          I am an avid open source and free software fan and contributor. I believe in giving back to the community, so I try to contribute to projects I use.
        </p>
      </section>

      <section className="p-6 border-2 border-[#3A7CA5] rounded-lg bg-gray-800 bg-opacity-50">
        <h2 className="text-3xl font-bold text-[#3A7CA5] mb-4">Work Experience</h2>
        <p className="text-lg text-[#C0C0C0] leading-relaxed">
          I have extensive experience with Python, including backend APIs, scripting, and web development with frameworks like Django, Sanic, and FastAPI.
          In the Node.js ecosystem, I am proficient in asynchronous development patterns and have worked with Express.js and other web frameworks.
          My frontend experience includes modern frameworks like Angular.js, React.js, and Vue.js, along with build tools like Webpack and Vite.
          I also have experience with Scala, primarily in Spark applications.
        </p>
      </section>
    </div>
  )
}

export default Home
