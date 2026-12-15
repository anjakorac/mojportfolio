const teamMembers = [
    {
        id: 1,
        name: "Član 1 Milana",
        role: "UI/UX i Frontend Developer",
        bio: "Zadužen/a za izgled, tipografiju, responzivnost i kartice/modal prikaze.",
        skills: ["CSS3 Grid/Flex", "UI Dizajn", "React"]
    },
    {
        id: 2,
        name: "Član 2 Anja",
        role: "Frontend i React Developer",
        bio: "Zadužen/a za strukturu aplikacije, React komponente, state i logiku rada.",
        skills: ["React", "JavaScript", "HTML/CSS"]
    },
    {
        id: 3,
        name: "Član 3 Marija",
        role: "Web Developer",
        bio: "Zadužen/a za podatke projekata, filtere, testiranje i kontakt formu.",
        skills: ["JavaScript", "React", "Web3Forms"]
    }
];

function About() {
    return (
        <section id="about" className="about-section">
            <div className="about-container">
                <div className="about-header">
                    <span className="section-subtitle">O NAMA</span>
                    <h2>
                        Upoznajte <span>Naš Tim</span>
                    </h2>
                    <p>
                        Tročlani tim učenika koji razvija veb aplikacije u React-u i Vite-u.
                    </p>
                </div>

                <div className="about-info">
                    <div>
                        <h4>9+</h4>
                        <span>Projekata</span>
                    </div>
                    <div>
                        <h4>3</h4>
                        <span>Člana tima</span>
                    </div>
                    <div>
                        <h4>React + Vite</h4>
                        <span>Tehnologije</span>
                    </div>
                </div>

                <div className="team-grid">
                    {teamMembers.map((member) => (
                        <div className="team-card" key={member.id}>
                            <div className="team-body">
                                <span className="team-number">0{member.id}</span>
                                <h3>{member.name}</h3>
                                <span className="team-role">{member.role}</span>
                                <p>{member.bio}</p>
                                <div className="project-tags">
                                    {member.skills.map((skill, idx) => (
                                        <span className="project-tag" key={`${member.id}-${idx}`}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default About;