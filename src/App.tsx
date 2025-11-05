import { Outlet, Link } from 'react-router-dom'

function App() {
  return (
    <div className="p-8 text-center">
      <h1 className="text-7xl font-bold mb-8 animate-pulse tracking-widest">R2-D2</h1>
      
      <nav className="mb-8">
        <ul className="flex justify-center gap-8">
          <li>
            <Link to="/" className="text-2xl hover:text-black hover:bg-[#00aaff] border-2 border-[#00aaff] rounded-lg px-4 py-2 transition-all duration-300 font-bold">Home</Link>
          </li>
          <li>
            <Link to="/resume" className="text-2xl hover:text-black hover:bg-[#00aaff] border-2 border-[#00aaff] rounded-lg px-4 py-2 transition-all duration-300 font-bold">Resume</Link>
          </li>
          <li>
            <Link to="/contact-info" className="text-2xl hover:text-black hover:bg-[#00aaff] border-2 border-[#00aaff] rounded-lg px-4 py-2 transition-all duration-300 font-bold">Contact Info</Link>
          </li>
        </ul>
      </nav>

      <Outlet />
    </div>
  )
}

export default App
