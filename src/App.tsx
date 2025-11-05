import { Outlet, Link } from 'react-router-dom'

function App() {
  return (
    <div className="max-w-4xl mx-auto p-8 border-4 border-[#3A7CA5] rounded-lg shadow-lg">
      <header className="text-center mb-10">
        <h1 className="text-6xl font-bold text-[#C0C0C0] tracking-widest">Alon Nisser</h1>
        <p className="text-[#3A7CA5] text-lg">Portfolio</p>
      </header>
      
      <nav className="mb-10">
        <ul className="flex justify-center gap-6">
          <li>
            <Link to="/" className="text-[#C0C0C0] hover:text-[#D64933] transition-colors duration-300 text-lg">Home</Link>
          </li>
          <li>
            <Link to="/resume" className="text-[#C0C0C0] hover:text-[#D64933] transition-colors duration-300 text-lg">Resume</Link>
          </li>
          <li>
            <Link to="/contact-info" className="text-[#C0C0C0] hover:text-[#D64933] transition-colors duration-300 text-lg">Contact Info</Link>
          </li>
        </ul>
      </nav>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default App
