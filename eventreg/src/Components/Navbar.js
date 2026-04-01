import React from 'react'

export default function Navbar(props) {
  return (
    <div>
      <nav className="navbar navbar-expand-lg bg-body-tertiary">
  <div className="container-fluid">
    <a class = "navbar-brand" href="/">
    <img src="https://media.licdn.com/dms/image/v2/D4E0BAQEJPN4o_HIeKw/company-logo_200_200/B4EZdo32ziHYAI-/0/1749811162819/sreenidhiuniversity_logo?e=2147483647&v=beta&t=2X5_54z-1hCu7VdkuMNWxQDX3KR_MeXO20Wt6A6w5A8" alt="Logo" width="30" height="24" className="d-inline-block align-text-top"/>
    </a>
    <a className="navbar-brand" href="/">{props.title}</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="cla/ssNamenavbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <a className="nav-link active" aria-current="page" href="/">Home</a>
        </li>
        <li className="nav-item">
          <a className="nav-link" href="/">Link</a>
        </li>
        <li className="nav-item dropdown">
          <a className="nav-link dropdown-toggle" href="/" role="button" data-bs-toggle="dropdown" aria-expanded="false">
            Dropdown
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="/">Action</a></li>
            <li><a className="dropdown-item" href="/">Another action</a></li>
            <li><hr className="dropdown-divider"/></li>
            <li><a className="dropdown-item" href="/">Something else here</a></li>
          </ul>
        </li>
      </ul>
      <form className="d-flex" role="search">
        <button className="form-control me-2" type="submit">Login</button>
        <button className="btn btn-outline-success" type="submit">Register</button>
      </form>
    </div>
  </div>
</nav>
    </div>
  )

}

