import ProjectCard from "./ProjectCard";

function Projects({
    projects,
    categories,
    authors,
    selectedCategory,
    selectedAuthor,
    onSelectCategory,
    onSelectAuthor,
    onOpenModal
}) {
    return (
        <section id="projects" className="projects-section">
            <div className="projects-container">
                <div className="projects-heading">
                    <span>NAŠI RADOVI</span>
                    <h2>
                        Timski <span>Projekti</span>
                    </h2>
                    <p>
                        Pregled školskih i samostalnih projekata sva tri člana tima.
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

                    <div className="filter-group">
                        <label htmlFor="author-filter" className="filter-label">
                            Autor:
                        </label>
                        <select
                            id="author-filter"
                            className="filter-select"
                            value={selectedAuthor}
                            onChange={(e) => onSelectAuthor(e.target.value)}
                        >
                            {authors.map((author) => (
                                <option key={author} value={author}>
                                    {author}
                                </option>
                            ))}
                        </select>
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