function ProjectCard({ project, onOpenModal }) {
    return (
        <article className="project-card">
            <div className="project-image">
                <img src={project.image} alt={project.title} />
            </div>

            <div className="project-content">
                <div className="project-meta">
                    <span className="project-author">{project.author}</span>
                    <span className="project-category">{project.category}</span>
                </div>

                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="project-tags">
                    {project.tags.map((tag, index) => (
                        <span className="project-tag" key={`${project.id}-${index}`}>
                            {tag}
                        </span>
                    ))}
                </div>

                <div className="project-actions">
                    <button
                        type="button"
                        className="project-details-btn"
                        onClick={() => onOpenModal(project)}
                    >
                        Detalji projekta
                    </button>

                    <a
                        href={project.url}
                        target="_blank"
                        rel="noreferrer"
                    >
                        GitHub ↗
                    </a>
                </div>
            </div>
        </article>
    );
}

export default ProjectCard;