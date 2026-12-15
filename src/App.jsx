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
const authors = ["Svi", "Član 1", "Član 2", "Član 3"];

function App() {
    const [selectedCategory, setSelectedCategory] = useState("Svi");
    const [selectedAuthor, setSelectedAuthor] = useState("Svi");
    const [activeProject, setActiveProject] = useState(null);

    const filteredProjects = projects.filter((project) => {
        const matchesCategory =
            selectedCategory === "Svi" || project.category === selectedCategory;
        const matchesAuthor =
            selectedAuthor === "Svi" || project.author === selectedAuthor;

        return matchesCategory && matchesAuthor;
    });

    return (
        <>
            <Navbar />
            <Home />
            <About />
            <Projects
                projects={filteredProjects}
                categories={categories}
                authors={authors}
                selectedCategory={selectedCategory}
                selectedAuthor={selectedAuthor}
                onSelectCategory={setSelectedCategory}
                onSelectAuthor={setSelectedAuthor}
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