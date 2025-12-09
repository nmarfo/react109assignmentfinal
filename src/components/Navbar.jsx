import { useContext } from "react";
import GlobalContext from "../state/globalContext";
import { Link, NavLink } from "react-router-dom";

function Navbar() {
  const { user, cart } = useContext(GlobalContext);

  function getTotalItems() {
    let sum = 0;
    for (let i = 0; i < cart.length; i++) {
      sum += cart[i].quantity;
    }
    return sum;
  }

  return (
    <nav className="navbar navbar-expand-lg bg-dark bg-gradient shadow-sm sticky-top" data-bs-theme="dark">
      <div className="container-fluid">
        <div className="navbar-brand text-white fw-bold fs-4">
        Nana’s Online Store
          </div>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item">
              <NavLink end to="/" className="nav-link">
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/catalog" className="nav-link">
                Catalog
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className="nav-link">
                About
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/admin" className="nav-link">
                Admin
              </NavLink>
            </li>
          </ul>

          <div className="d-flex align-items-center gap-3">
            <span className="text-light small">
              Signed in as <strong>{user.name}</strong>
            </span>
            <Link to="/cart" className="btn btn-outline-light btn-sm">
              Cart <span className="badge bg-light text-dark ms-1">{getTotalItems()}</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
