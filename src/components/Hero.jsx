import Button from "./Button";

function Hero() {
  return (
    <section className="hero-section py-5  margin-bottom" id="hero">
      <div className="container">
        <div className="row align-items-center">
            
          <div className="col-lg-5 mb-4 mb-lg-0">
            <div className="hero-card p-4">
              <h1 className="text-white">
                Hi, I’m <span className="text-danger">Michael</span>
              </h1>
              <p className="text-light fs-5">
                  Web designer and developer working for envato.com in Paris, France.
              </p>

              <ul className="list-unstyled hero-info mt-4 text-light ">
                <li className="fs-5 "> <i className="fa-regular fa-file text-danger fs-3 m-2" />Frontend Developer</li>
                <li><i className="fa-regular fa-envelope text-danger fs-2 m-2"></i>michael@domain.com</li>
                <li><i className="fa-solid fa-location-dot text-danger fs-2 m-2"></i>Kingston, New York 12401</li>
              </ul>

             
            </div>
            <div className="hero-card p-4 mt-4">
                  <h4 className="text-light">Download my curriculum vitae:</h4>
                <div className="mt-4 d-flex gap-3">
               <Button text="Download CV"/>
               <Button text="Contact Me"/>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="hero-image">
              <img
                src="./img/hero.png"
                alt="profile"
                className="img-fluid rounded-5 p-4"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;
