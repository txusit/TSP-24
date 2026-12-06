import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import { Container, Row, Col } from 'reactstrap';

import bgImage from '../../assets/images/event/banner2026.png';

class Section extends Component {
  render() {
    return (
      <React.Fragment>
        <section
          className="bg-half-260 d-table w-100"
          style={{
            background: `url(${bgImage}) center center`,
            backgroundSize: 'cover',
            backgroundRepeat: 'no-repeat',
          }}
        >
          <div
            className="bg-overlay bg-black bg-gradient"
            style={{ opacity: '0.55' }}
          ></div>
          <Container>
            <Row className="justify-content-center">
              <Col lg="10" className="text-center">
                <div className="title-heading">
                  <h1 className="display-4 title-dark text-white fw-bold mb-3">
                    Texas Stock Pitch
                  </h1>
                  <p className="para-desc title-dark mx-auto text-light">
                    USIT's annual stock pitch competition is returning soon.
                    <br />
                    Dates and applications will be announced here.
                  </p>

                  <div className="mt-4 pt-2">
                    <Link
                      to="/page-contact"
                      className="btn btn-success mt-2 me-2"
                    >
                      Get in Touch
                    </Link>
                  </div>
                </div>
              </Col>
            </Row>
          </Container>
        </section>
        <div className="position-relative">
          <div className="shape overflow-hidden text-white">
            <svg
              viewBox="0 0 2880 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M0 48H1437.5H2880V0H2160C1442.5 52 720 0 720 0H0V48Z"
                fill="currentColor"
              ></path>
            </svg>
          </div>
        </div>
      </React.Fragment>
    );
  }
}

export default Section;
