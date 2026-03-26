import { Navbar, Hero, About, Skills, Projects, Experience, Contact, Footer } from "../components/PortfolioComponents";
import { Toaster } from "sonner";

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-blue-500 selection:text-white font-sans">
      <Toaster position="top-center" theme="dark" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
