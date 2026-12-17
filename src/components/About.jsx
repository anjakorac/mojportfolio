const profileData = {
    number: "01",
    name: "Anja",
    role: "Frontend i React Developer",
    bio: "Zadužena za strukturu aplikacije, React komponente, state, korisnički interfejs i objavljivanje projekata.",
    skills: ["React", "JavaScript", "HTML/CSS", "Vite"]
};

function About() {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-header">
                    <span className="section-subtitle">O MENI</span>
                    <h2>
                        Upoznajte <span>Moj Rad</span>
                    </h2>
                    <p>
                        Učenica koja razvija moderne i responzivne veb aplikacije u React-u i Vite-u.
                    </p>
                </div>

               <div className="about-info about-info--single">
                    <a href="#projects" className="about-stat-link">
                        <h4>9+</h4>
                        <span>Projekata</span>
                    </a>
                    <div className="about-stat-box">
                        <h4>React + Vite</h4>
                        <span>Tehnologije</span>
                    </div>
                </div>

                <div className="team-grid team-grid--single">
                    <div className="team-card">
                        <div className="team-body">
                            <span className="team-number">{profileData.number}</span>
                            <h3>{profileData.name}</h3>
                            <span className="team-role">{profileData.role}</span>
                            <p>{profileData.bio}</p>
                            <div className="project-tags">
                                {profileData.skills.map((skill, idx) => (
                                    <span className="project-tag" key={idx}>
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

export default About;