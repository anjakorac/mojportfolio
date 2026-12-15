// src/components/ProjectModal.jsx
function ProjectModal({ project, onClose }) {
    if (!project) return null;

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <button
                    type="button"
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Zatvori modal"
                >
                    ✕
                </button>

                <div className="modal-image">
                    <img src={project.image} alt={project.title} />
                </div>

                <div className="modal-body">
                    <div className="project-meta">
                        <span className="project-author">{project.author}</span>
                        <span className="project-category">{project.category}</span>
                    </div>

                    <h2>{project.title}</h2>
                    <p>{project.description}</p>

                    <div className="project-tags">
                        {project.tags.map((tag, index) => (
                            <span className="project-tag" key={`${project.id}-modal-${index}`}>
                                {tag}
                            </span>
                        ))}
                    </div>

                    <div className="modal-links">
                        <a
                            href={project.url}
                            target="_blank"
                            rel="noreferrer"
                            className="home-btn-primary"
                        >
                            Kod / GitHub ↗
                        </a>

                        {project.demoUrl && (
                            <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="home-btn-secondary"
                            >
                                Live Demo ↗
                            </a>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProjectModal;