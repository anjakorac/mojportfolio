function Navbar() {
    return (
        <nav className="navbar">
            <a href="#home" className="navbar-logo">
                PORTFOLIO<span>.</span>
            </a>

            <ul className="navbar-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>

            <a href="#contact" className="navbar-button">
                Contact me ↗
            </a>
        </nav>
    );
}

export default Navbar;