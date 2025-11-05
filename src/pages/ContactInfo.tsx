function ContactInfo() {
  return (
    <div className="p-6 border-2 border-[#3A7CA5] rounded-lg bg-gray-800 bg-opacity-50">
      <h2 className="text-3xl font-bold text-[#3A7CA5] mb-4">Contact Info</h2>
      <div className="space-y-4 text-lg text-[#C0C0C0]">
        <p>You can reach me via email at: <a href="mailto:alon.nisser@gmail.com" className="text-[#D64933] hover:underline">alon.nisser@gmail.com</a></p>
        <p>Check out my GitHub profile: <a href="https://github.com/alonnisser" target="_blank" rel="noopener noreferrer" className="text-[#D64933] hover:underline">github.com/alonnisser</a></p>
        <p>Connect with me on LinkedIn: <a href="https://www.linkedin.com/in/alonnisser/" target="_blank" rel="noopener noreferrer" className="text-[#D64933] hover:underline">linkedin.com/in/alonnisser</a></p>
      </div>
    </div>
  )
}

export default ContactInfo
