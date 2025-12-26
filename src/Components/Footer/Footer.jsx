import { useState } from 'react';
import './Footer.css';

function Footer() {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'darker' : 'dark');
    document.body.classList.toggle('darker-theme');
  };

  return (
    <footer className={`footer fade-in-footer ${theme}`}>
      <div className="container footer-content">

        <div className="footer-col">
          <h3>ABDO Education</h3>
          <p>
            ABDO Education is an online learning platform designed to help students
            develop real-world skills in programming, technology, and digital careers.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <ul>
            <li>Home</li> <br />
            <li>Courses</li>
            <li>Roadmap</li>
            <li>Mentors</li> <br />
            <li>FAQ</li>
          </ul>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>Email: support@abdoeducation.com</p>
          <p>Phone: +998 88-701-95-75</p>
          <p>Phone: +998 33-702-97-77</p>
          <p>Location: Online Worldwide</p>
        </div>

        <div className="footer-col">
          <h4>Follow Us</h4>

          <div className="socials">
            <a href="#">Instagram</a>
            <a href="#">Telegram</a>
            <a href="#">YouTube</a>
          </div>

          <button className="theme-btn" onClick={toggleTheme}>
            Switch Theme
          </button>
        </div>

      </div>

      <div className="footer-bottom">
        © 2025 ABDO Education. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
