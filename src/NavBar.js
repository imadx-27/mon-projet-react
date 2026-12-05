import { Link } from "react-router-dom";

function NavBar() {
    return (
        <div>
            <Link to="/">Home</Link>
            <Link to="/about"> / À Propos</Link>
            <Link to="/articles"> / Articles</Link>
        </div>
    );
}

export default NavBar;