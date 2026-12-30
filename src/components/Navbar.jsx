function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container-fluid">
        <a className="navbar-brand" href="/">
          TextUtils
        </a>

        <div className="navbar-nav ms-auto">
          <a className="nav-link active" href="/">
            Home
          </a>

          <a className="nav-link" href="#about">
            About
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;