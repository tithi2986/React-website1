import { useState } from "react";

function Header() {

  const [showMenu, setShowMenu] = useState(false);
  
  return (
    <header className="header py-3">
      <div className="container-fluid">
        <div className="row align-items-center">

          <div className="col-lg-3 col-6 d-flex align-items-center gap-2 ps-lg-5">
            <img src="./img/logo.png" alt="" className="rounded-circle" />
          </div>

          <div className="col-lg-7 d-none d-lg-flex justify-content-center">
            <ul className="nav-list d-flex gap-5 list-unstyled mb-0 text-white">
              <li><a href="#hero">I AM</a></li>
              <li><a href="#experience">MY EXPERIENCE</a></li>
              <li><a href="#education">EDUCATION</a></li>
              <li><a href="">PORTFOLIO</a></li>
              <li><a href="#blog">BLOG</a></li>
              <li><a href="#contact">CONTACTS</a></li>
            </ul>
          </div>

          <div className="col-lg-2 d-none d-lg-flex justify-content-end pe-lg-5">
            <button className="btn hire-btn">HIRE ME</button>
          </div>
          <div className="col-6 d-lg-none text-end pe-4">
            <button
              className="btn btn-outline-light"
              onClick={() => setShowMenu(!showMenu)}
            >
              ☰
            </button>
          </div>
        </div>
        {showMenu && (
          <div className="d-lg-none mt-3 text-center">
            <ul className=" nav-list list-unstyled text-white">
              <li className="py-2"><a href="#hero">I AM</a></li>
              <li className="py-2"><a href="#experience">MY EXPERIENCE</a></li>
              <li className="py-2"><a href="#education">EDUCATION</a></li>
              <li className="py-2"><a href="">PORTFOLIO</a></li>
              <li className="py-2"><a href="#blog">BLOG</a></li>
              <li className="py-2"><a href="#contact">CONTACTS</a></li>
              <li className="py-3">
                <button className="btn hire-btn">HIRE ME</button>
              </li>
            </ul>
          </div>
        )}

      </div>
    </header>
  );
}
export default Header;
