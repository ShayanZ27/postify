import { Link } from 'react-router-dom';
import './Navbar.css';

export default function Navbar() {
    return (
        <nav className="navbar glass">
            <div className="navbar-container">
                <Link to="/feed" className="navbar-brand">Postify</Link>
                <div className="navbar-links">
                    <Link to="/feed" className="nav-link">Feed</Link>
                    <Link to="/create-post" className="nav-link primary-btn">Upload</Link>
                </div>
            </div>
        </nav>
    );
}
