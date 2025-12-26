import { Link, useNavigate } from 'react-router-dom';
import './Header.css';

function Header() {
  const navigate = useNavigate();
  const token = localStorage.getItem('token');

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <header>
      <div className="container">
        <img src="/a.png" alt="Header Logo" />

        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
              <Link to="/about">About us</Link>
              <Link to="/centers">Other centers</Link>
              <Link to="/contact">Contact us</Link>
            </li>
          </ul>
        </nav>

        <div className="HeaderButtons">
          {token ? (
            <button onClick={logout}>Logout</button>
          ) : (
            <>
              <Link to="/login">
                <button>Login</button>
              </Link>

              <Link to="/register">
                <button>Register</button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
