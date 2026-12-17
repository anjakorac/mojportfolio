import ProjectCard from "./ProjectCard";

function Projects({
    projects,
    categories,
    selectedCategory,
    onSelectCategory,
    onOpenModal
}) {
    return (
        <section id="projects" className="projects-section">
            <div className="projects-container">
                <div className="projects-heading">
                    <span>MOJI RADOVI</span>
                    <h2>
                        Moji <span>Projekti</span>
                    </h2>
                    <p>
                        Pregled mojih školskih i samostalnih veb projekata i aplikacija.
                    </p>
                </div>

                <div className="projects-filters">
                    <div className="filter-group">
                        {categories.map((category) => (
                            <button
                                type="button"
                                key={category}
                                className={`filter-btn ${selectedCategory === category ? "active" : ""}`}
                                onClick={() => onSelectCategory(category)}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {projects.length === 0 ? (
                    <p className="empty-state">
                        Nema projekata za izabrani filter.
                    </p>
                ) : (
                    <div className="projects-grid">
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                project={project}
                                onOpenModal={onOpenModal}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
}

export default Projects;