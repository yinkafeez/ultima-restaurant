import styles from "./About.module.css";

import showcase3 from "../../images/restaurant/showcase-3.webp";
import showcase6 from "../../images/restaurant/showcase-6.webp";
import showcase8 from "../../images/restaurant/showcase-8.webp";

import { FaAward } from "react-icons/fa";
import { BsTrophy } from "react-icons/bs";

export default function About() {
  return (
    <section id="about" className={` ${styles.about}`}>
      {/* Section Title */}
      <div className={`container  ${styles.sectionTitle}`} data-aos="fade-up">
        <span className={styles.descriptionTitle}>&nbsp;About</span>
        <h2>About</h2>
        <p>
          Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
          consectetur velit
        </p>
      </div>
      {/* End Section Title */}

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row g-5 align-items-center">
          <div className="col-lg-6" data-aos="fade-up">
            <div className={styles.aboutContent}>
              <h2>Experience Our Unique Approach</h2>
              <p className={styles.fstItalic}>
                Integer posuere erat a ante venenatis dapibus posuere velit
                aliquet. Vestibulum id ligula porta felis euismod semper.
              </p>
              <p>
                Morbi leo risus, porta ac consectetur ac, vestibulum at eros.
                Aenean eu leo quam. Pellentesque ornare sem lacinia quam
                venenatis vestibulum. Curabitur blandit tempus porttitor.
              </p>
              <div className="row mt-4">
                <div className="col-md-6">
                  <div
                    className={styles.featureItem}
                    data-aos="fade-up"
                    data-aos-delay="150"
                  >
                    <FaAward size={30} className={styles.icon} />
                    <h4>Exceptional Service</h4>
                    <p>
                      Donec sed odio dui. Nulla vitae elit libero, a pharetra
                      augue.
                    </p>
                  </div>
                </div>
                <div className="col-md-6">
                  <div
                    className={styles.featureItem}
                    data-aos="fade-up"
                    data-aos-delay="200"
                  >
                    <BsTrophy size={30} className={styles.icon} />
                    <h4>Industry Recognition</h4>
                    <p>
                      Praesent commodo cursus magna, vel scelerisque nisl
                      consectetur et.
                    </p>
                  </div>
                </div>
              </div>
              <div
                className={` mt-4 ${styles.signature}`}
                data-aos="fade-up"
                data-aos-delay="250"
              >
                <p className={styles.chefName}>
                  Ultima Restuarant, Head of Operations
                </p>
                {/* <img
                  src="assets/img/misc/signature-1.webp"
                  alt="Chef Signature"
                  className="img-fluid"
                /> */}
              </div>
            </div>
          </div>
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="300">
            <div className={styles.aboutGallery}>
              <div className="row g-3">
                <div className="col-6">
                  <img
                    src={showcase3}
                    className="img-fluid rounded"
                    alt="Restaurant Image"
                  />
                </div>
                <div className="col-6">
                  <img
                    src={showcase8}
                    className="img-fluid rounded"
                    alt="Restaurant Image"
                  />
                </div>
                <div className="col-12 mt-3">
                  <div className={styles.yearsBadge}>
                    <span className={styles.number}>10</span>
                    <span className={styles.text}>Years of Dedication</span>
                  </div>
                  <img
                    src={showcase6}
                    className="img-fluid rounded"
                    alt="Restaurant Image"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
