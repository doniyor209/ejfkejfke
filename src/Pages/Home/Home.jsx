import { useEffect } from 'react';
import Footer from '../../Components/Footer/Footer';
import Header from '../../Components/Header/Header';
import './Home.css';

function Home() {
    useEffect(() => {
        // Fade-in анимация при скролле
        const faders = document.querySelectorAll('.fade-in');
        const appearOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
        const appearOnScroll = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) return;
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            });
        }, appearOptions);
        faders.forEach(fader => appearOnScroll.observe(fader));

        // Анимация Skill Circles
        const circles = document.querySelectorAll('.circle');
        circles.forEach(circle => {
            const percentage = circle.getAttribute('data-percentage');
            circle.style.setProperty('--percentage', percentage);
            circle.innerText = `${percentage}%`;
        });

        // Анимация Stats
        const counters = document.querySelectorAll('.stat h3');
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;
                const increment = target / 200;
                if (count < target) {
                    counter.innerText = Math.ceil(count + increment);
                    setTimeout(updateCount, 10);
                } else {
                    counter.innerText = target;
                }
            };
            updateCount();
        });
    }, []);

    return (
        <div>
            <Header></Header>

            <main>
                <section className="hero">
                    <div className="container">
                        <h1>ABDO Education</h1>
                        <h2 className="dynamic-text fade-in">Learn. Grow. Succeed.</h2>
                        <button className="cta-btn fade-in">Explore Courses</button>
                    </div>
                </section>

                <section className="courses">
                    <div className="container course-list">
                        <div className="course-card fade-in">
                            <h3>Web Development</h3>
                            <p>Learn HTML, CSS, JavaScript & React.</p>
                        </div>
                        <div className="course-card fade-in">
                            <h3>Python Programming</h3>
                            <p>Automate tasks, data analysis, AI basics.</p>
                        </div>
                        <div className="course-card fade-in">
                            <h3>Data Science</h3>
                            <p>Analyze data, build models, visualize results.</p>
                        </div>
                    </div>
                </section>

                <section className="advantages fade-in">
                    <div className="container">
                        <h2>Why Choose ABDO Education?</h2>
                        <div className="adv-list">
                            <div className="adv-item">Online Courses</div>
                            <div className="adv-item">Hands-on Projects</div>
                            <div className="adv-item">Certificates</div>
                            <div className="adv-item">Mentor Support</div>
                        </div>
                    </div>
                </section>

                <section className="stats fade-in">
                    <div className="container stats-list">
                        <div className="stat">
                            <h3 data-target="1200">0</h3>
                            <p>Students Enrolled</p>
                        </div>
                        <div className="stat">
                            <h3 data-target="50">0</h3>
                            <p>Available Courses</p>
                        </div>
                        <div className="stat">
                            <h3 data-target="300">0</h3>
                            <p>Projects Completed</p>
                        </div>
                    </div>
                </section>

                <section className="roadmap fade-in">
                    <div className="container">
                        <h2>Student Journey</h2>
                        <ul className="timeline">
                            <li><span>Start</span></li>
                            <li><span>Learn</span></li>
                            <li><span>Practice</span></li>
                            <li><span>Graduate</span></li>
                        </ul>
                    </div>
                </section>

                <section className="skills fade-in">
                    <div className="container skill-circles">
                        <div className="skill">
                            <div className="circle" data-percentage="90"></div>
                            <p>HTML</p>
                        </div>
                        <div className="skill">
                            <div className="circle" data-percentage="80"></div>
                            <p>CSS</p>
                        </div>
                        <div className="skill">
                            <div className="circle" data-percentage="75"></div>
                            <p>JavaScript</p>
                        </div>
                    </div>
                </section>

                <section className="quotes fade-in">
                    <div className="container">
                        <h2 className="quote">"Learning never stops."</h2>
                    </div>
                </section>

                <section className="mentors fade-in">
                    <div className="container">
                        <h2>Meet Our Mentors</h2>
                        <div className="mentor-list">
                            <div className="mentor-card">
                                <img src="https://via.placeholder.com/150" alt="Mentor 1" />
                                <h3>Toshev Doniyor</h3>
                                <br />
                                <p>Frontend Specialist</p>
                                <br />
                                <p>Backend Expert</p>
                            </div>
                            <div className="mentor-card">
                                <img src="https://via.placeholder.com/150" alt="Mentor 2" />
                                <h3>Sobirov Abdulbosid</h3><br />
                                <p>Disigner Expert</p><br />

                            </div>
                            <div className="mentor-card">
                                <img src="https://via.placeholder.com/150" alt="Mentor 2" />
                                <h3>Odilov Mukhammadyusuf</h3>
                                <p>Support Teacher <br /> | Frontend  <br />and <br /> Backend <br /> |</p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="faq fade-in">
                    <div className="container">
                        <h2>Frequently Asked Questions</h2>
                        <div className="faq-item">
                            <h3>How long are the courses?</h3>
                            <p>Courses typically last 9-12 months depending on the topic.</p>
                        </div>
                        <div className="faq-item">
                            <h3>Do I get a certificate?</h3>
                            <p>Yes! All completed courses provide an official certificate.</p>
                        </div>
                    </div>
                </section>

                <section className="partners fade-in">
                    <div className="container partner-logos">
                        <img src="https://via.placeholder.com/150" alt="Company 1" />
                        <img src="https://via.placeholder.com/150" alt="Company 2" />
                        <img src="https://via.placeholder.com/150" alt="Company 3" />
                    </div>
                </section>

                <section className="cta fade-in">
                    <div className="container">
                        <h2>Ready to start learning?</h2>
                        <button className="cta-btn">Start Your Free Lesson</button>
                    </div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default Home;
