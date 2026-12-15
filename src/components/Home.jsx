function Home() {
    return (
        <section id="home" className="home-section">
            <div className="home-content">
                <span className="home-subtitle">
                    WELCOME TO OUR PORTFOLIO
                </span>

                <h1>
                    Hi, We're <span>Team Portfolio</span>
                </h1>

                <h2>Frontend & Web Developers</h2>

                <p>
                    Pravimo moderne, responzivne i pregledne veb aplikacije u React-u i Vite-u.
                </p>

                <div className="home-buttons">
                    <a href="#projects" className="home-btn-primary">
                        View Our Work
                    </a>

                    <a href="#contact" className="home-btn-secondary">
                        Contact Us
                    </a>
                </div>
            </div>

            <div className="home-scroll">
                <span></span>
                SCROLL TO EXPLORE
            </div>
        </section>
    );
}

export default Home;