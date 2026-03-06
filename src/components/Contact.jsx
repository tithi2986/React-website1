import Heading from "./Heading";

const Contact = () => {
  return (
    <section className="margin-top" id="contact">
      <div className="container">
        <div className="text-center mb-5">
          <Heading subtitle="CONTACT" title="Contact With Me" />
        </div>

        <div className="row g-4">
          <div className="col-xl-4 col-lg-4  col-12">
            <div className="card hero-card p-4 h-100">
              <img
                src="./img/contact-1.png"
                className="card-img-top img-fluid rounded"
                alt="profile"
              />

              <div className="card-body px-0">
                <h3 className="text-white text-center text-md-start">
                  Nevine Acotanza
                </h3>

                <span className="text-light fs-5 d-block text-center text-md-start">
                  Chief Operating Officer
                </span>

                <p className="text-light fs-5 mt-3 text-center text-md-start">
                  I am available for freelance work. Connect with me via and call
                  in to my account.
                </p>

                <span className="text-light d-block text-center text-md-start">
                  Phone : +91-824531654
                </span>

                <span className="text-light d-block text-center text-md-start">
                  Email : tithip2986@gmail.com
                </span>

                <div className="mt-4 text-light text-center text-md-start">
                  FIND WITH ME
                  <div className="social-icon mt-2 d-flex justify-content-center justify-content-md-start gap-3">
                    <a href="#"><i className="fa-brands fa-facebook-f"></i></a>
                    <a href="#"><i className="fa-brands fa-twitter"></i></a>
                    <a href="#"><i className="fa-brands fa-linkedin-in"></i></a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-xl-8 col-lg-8  col-12">
            <div className="card hero-card p-4 h-100">
              <form className="form-wrapper">
                <div className="row">
                  <div className="col-md-6 col-12 mb-4">
                    <label className="text-light opacity-75 mb-2">
                      YOUR NAME
                    </label>
                    <input type="text" className="form-control custom-input text-light" required />
                  </div>

                  <div className="col-md-6 col-12 mb-4">
                    <label className="text-light opacity-75 mb-2">
                      PHONE NUMBER
                    </label>
                    <input type="text" className="form-control custom-input text-light" required />
                  </div>

                  <div className="col-12 mb-4">
                    <label className="text-light opacity-75 mb-2">
                      EMAIL
                    </label>
                    <input type="email" className="form-control custom-input text-light" required />
                  </div>

                  <div className="col-12 mb-4">
                    <label className="text-light opacity-75 mb-2">
                      SUBJECT
                    </label>
                    <input type="text" className="form-control custom-input text-light" required />
                  </div>

                  <div className="col-12 mb-4">
                    <label className="text-light opacity-75 mb-2">
                      YOUR MESSAGE
                    </label>
                    <textarea rows="5" className="form-control custom-input text-light" required></textarea>
                  </div>

                  <div className="col-12">
                    <button
                      type="submit" className="btn w-100 text-light hero-image p-3">
                      SEND MESSAGE
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;