import { Link } from "react-router-dom";

function NotFound () {
    return(
        <div className="text-center">
            <h1>Not Found</h1>
            <p>Oops the page you are looking for does not exist</p>

            <Link to="/" className="btn btn-dark">Go Home</Link>
        </div>

    )
}

export default NotFound;