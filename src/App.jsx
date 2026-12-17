import { useState } from "react";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import About from "./components/About";
import Projects from "./components/Projects";
import ProjectModal from "./components/ProjectModal";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import projects from "./data/projects";

const categories = ["Svi", "HTML/CSS", "JavaScript", "React"];

function App() {
    const [selectedCategory, setSelectedCategory] = useState("Svi");
    const [activeProject, setActiveProject] = useState(null);

    const filteredProjects = projects.filter((project) =>
        selectedCategory === "Svi" ? true : project.category === selectedCategory
    );

    return (
        <>
            <Navbar />
            <Home />
            <About />
            <Projects
                projects={filteredProjects}
                categories={categories}
                selectedCategory={selectedCategory}
                onSelectCategory={setSelectedCategory}
                onOpenModal={setActiveProject}
            />
            <Contact />
            <Footer />
            <ProjectModal
                project={activeProject}
                onClose={() => setActiveProject(null)}
            />
        </>
    );
}

export default App;