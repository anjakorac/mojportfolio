import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function Contact() {
    async function posaljiPoruku(event) {
        event.preventDefault();

        const forma = event.target;
        const podaci = new FormData(forma);

        try {
            const odgovor = await fetch(
                'https://api.web3forms.com/submit',
                {
                    method: 'POST',
                    body: podaci
                }
            );

            const rezultat = await odgovor.json();

            if (odgovor.ok && rezultat.success) {
                toast.success('Poruka je uspešno poslata!');
                forma.reset();
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
            } else {
                toast.error('Došlo je do greške prilikom slanja poruke.');
            }
        } catch (error) {
            toast.error('Greška u komunikaciji sa serverom.');
        }
    }

    return (
        <section id="contact" className="contact-section">
            <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="dark"
            />

            <div className="contact-container">
                <div className="contact-info">
                    <span className="section-label">CONTACT</span>

                    <h2>
                        Let's work <span>together.</span>
                    </h2>

                    <p>
                        Imate ideju za projekat ili želite da sarađujemo?
                        Slobodno nam pošaljite poruku putem kontakt forme.
                    </p>

                    <div className="contact-details">
                        <p>✉ anjako009@gmail.com</p>
                        <p>📍 Srbija</p>
                    </div>
                </div>

                <form
                    className="contact-form"
                    onSubmit={posaljiPoruku}
                >
                    <input
                        type="hidden"
                        name="access_key"
                        value="548f99d8-8e3a-4858-ad0c-64f850003dda"
                    />

                    <div className="form-group">
                        <label htmlFor="name">Your name</label>
                        <input
                            type="text"
                            id="name"
                            name="name"
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email address</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            placeholder="Enter your email"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="message">Your message</label>
                        <textarea
                            id="message"
                            name="message"
                            rows="6"
                            placeholder="Write your message..."
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="contact-button">
                        Send Message <span>↗</span>
                    </button>
                </form>
            </div>
        </section>
    );
}

export default Contact;