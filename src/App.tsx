import './App.css'
import About from './components/About';
import GetInTouch from './components/GetInTouch';

function App() {
  return (
    <>
      <nav className="space-x-4 flex justify-center gap-4">
        <a href="#home" className="no-underline text-white">Home</a>
        <a href="#about" className="no-underline text-white">About</a>
        <a href="#skills" className="no-underline text-white">Skills</a>
        <a href="#projects" className="no-underline text-white">Projects</a>
        <a href="#contact" className="no-underline text-white">Contact</a>
      </nav>

      <section id="home" className="snap-start flex flex-col items-center justify-center h-screen">
        <h1 className="text-5xl md:text-6xl font-bold mb-4">Hi, I'm Caio</h1>
        <p className="text-lg md:text-xl max-w-xl mb-8 text-gray-300">I'm a Backend Developer.</p>
      </section>

      <section id="about" className="snap-start flex items-center justify-center h-screen">
        <About />
      </section>

      <section id="projects" className="snap-start flex items-center justify-center h-screen">
        <h2 className="text-4xl">Projects Section</h2>
      </section>

      <section id="contact" className="snap-start flex items-center justify-center h-screen">
        <GetInTouch />
      </section>
    </>
  );
}

export default App
