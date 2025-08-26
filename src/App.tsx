import Navbar from "./components/Navbar"
import Home from "./components/Home"
import About from "./components/About"
import Experiences from "./components/Experiences"
import Project from "./components/Project"
import Footer from "./components/Footer"

function App() {
  return (
    <div className="m">
      <div className="p-5 md:px-[15%]">
        <Navbar />
        <Home />
      </div>
      <About />
      <div className="p-5 md:px-[15%]">
          <Experiences />
          <Project />
      </div>
      <Footer />
    </div>
  )
}

export default App