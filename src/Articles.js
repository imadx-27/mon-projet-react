import { Link } from "react-router-dom";

function Articles() {
    return (
        <div>
            <h1>Les articles</h1>
            
            <h2>Premier article</h2>
            <Link to="/articles/1">Afficher les détails</Link>
            
            <h2>Deuxieme article</h2>
            <Link to="/articles/2">Afficher les détails</Link>
            
            <h2>Troisieme article</h2>
            <Link to="/articles/3">Afficher les détails</Link>
        </div>
    );
}

export default Articles;