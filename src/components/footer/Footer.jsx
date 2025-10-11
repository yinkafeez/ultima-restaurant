import styles from "./Footer.module.css";

import { BsFillTelephoneFill } from "react-icons/bs";
import { FiFacebook, FiInstagram } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa";
import { BsFillGeoAltFill } from "react-icons/bs";
import { FaChevronRight } from "react-icons/fa6";
import { IoIosSend } from "react-icons/io";

import logo from "../../images/logo.png";

export default function Footer() {
  return (
    <footer id="footer" className={`footer dark-background ${styles.footer}`}>
      <div className="container">
        <div className="row gy-5">
          <div className="col-lg-4">
            <div className={styles.footerContent}>
              <a
                href="index.html"
                className={`logo d-flex align-items-center mb-4 ${styles.logo}`}
              >
                <img src={logo} height={70} width={100} alt="logo" />
              </a>
              <p className="mb-4">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Molestiae, exercitationem corrupti dolor quaerat inventore
                tempora veritatis rem. Excepturi natus quidem cumque dolores ad
                maxime, voluptatibus rem corrupti esse cum laudantium!
              </p>
              <div className={styles.newsletterForm}>
                <h5>Stay Updated</h5>
                <form
                  action="forms/newsletter.php"
                  method="post"
                  className={styles.phpEmailForm}
                >
                  <div className="input-group">
                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter your email"
                      required
                    />
                    <button type="submit" className={styles.btnSubscribe}>
                      <IoIosSend size={25} className={styles.icon} />
                    </button>
                  </div>
                  <div className={styles.loading}>Loading</div>
                  <div className={styles.errorMessage}></div>
                  <div className={styles.sentMessage}>
                    Thank you for subscribing!
                  </div>
                </form>
              </div>
            </div>
          </div>

          <div className="col-lg-4 col-6 justify-center align-middle">
            <div className={styles.footerLinks}>
              <h4>Company</h4>
              <ul>
                <li>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} /> About
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} /> Gallery
                  </a>
                </li>

                <li>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} /> Blog
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} /> Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* <div className="col-lg-2 col-6">
            <div className={styles.footerLinks}>
              <h4>Solutions</h4>
              <ul>
                <li>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} /> Digital
                    Strategy
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} /> Cloud
                    Computing
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} /> Data
                    Analytics
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} /> AI
                    Solutions
                  </a>
                </li>
                <li>
                  <a href="#">
                    <FaChevronRight size={20} className={styles.icon} />{" "}
                    Cybersecurity
                  </a>
                </li>
              </ul>
            </div>
          </div> */}

          <div className="col-lg-4">
            <div className={styles.footerContact}>
              <h4>Get in Touch</h4>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <BsFillGeoAltFill size={20} className={styles.icon} />
                </div>
                <div className={styles.contactInfo}>
                  <p>
                    Secretariat Rd, UI Road,
                    <br />
                    adjacent NSCDC Command,
                    <br />
                    Customs, Old Bodija,
                    <br />
                    Ibadan 200285, Oyo
                  </p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <BsFillTelephoneFill size={20} className={styles.icon} />
                </div>
                <div className={styles.contactInfo}>
                  <p>0803 422 7575</p>
                </div>
              </div>
              <div className={styles.contactItem}>
                <div className={styles.contactIcon}>
                  <FaEnvelope size={20} className={styles.icon} />
                </div>
                <div className={styles.contactInfo}>
                  <p>contact@example.com</p>
                </div>
              </div>
              <div className={styles.socialLinks}>
                <a href="#">
                  <FiFacebook size={24} />
                </a>
                <a href="#">
                  <FaWhatsapp size={24} />
                </a>
                <a href="#">
                  <FiInstagram size={24} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={styles.footerBottom}>
        <div className="container">
          <div className="row align-items-center">
            <div className=" col-6">
              <div className={styles.copyright}>
                <p>
                  © <span>Copyright</span>{" "}
                  <strong className={`px-1 ${styles.sitename}`}>Ultima</strong>
                  <span>All Rights Reserved</span>
                </p>
              </div>
            </div>
            <div className="col-lg-6">
              <div className={styles.footerBottomLinks}>
                <a href="#">Privacy Policy</a>
                <a href="#">Terms of Service</a>
                <a href="#">Cookie Policy</a>
              </div>
              <div className={styles.credits}>
                Designed by{" "}
                <a href="https://wa.me/7076268768">AbdulAfeez Adeyinka</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
