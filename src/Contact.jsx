import React from "react";
import { FaEnvelope, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <div className="container mt-5">
      <h2 className="text-center mb-4">📬 Contact Me</h2>
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow-lg border-0 rounded-3">
            <div className="card-body text-center">
              <p className="lead mb-4">
                I’d love to connect! Feel free to reach out via email or connect
                with me on GitHub & LinkedIn.
              </p>

              <div className="d-flex flex-column gap-3">
                <a
                  href="mailto:dongatejasri0451@gmail.com"
                  className="btn btn-outline-primary d-flex align-items-center justify-content-center"
                >
                  <FaEnvelope className="me-2" /> dongatejasri0451@gmail.com
                </a>

                <a
                  href="https://github.com/Tejasri0603"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-dark d-flex align-items-center justify-content-center"
                >
                  <FaGithub className="me-2" /> github.com/Tejasri0603
                </a>

                <a
                  href="https://linkedin.com/in/tejasri-donga"
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-outline-info d-flex align-items-center justify-content-center"
                >
                  <FaLinkedin className="me-2" /> linkedin.com/in/tejasri-donga
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Contact;
