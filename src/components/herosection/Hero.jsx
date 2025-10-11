import styles from "./Hero.module.css";
import video from "../../images/restaurant/video-4.mp4";

import { IoCall } from "react-icons/io5";
import { FaRegClock } from "react-icons/fa";
import { GrLocation } from "react-icons/gr";

export default function Hero() {
  return (
    <section id="hero" className={` dark-background ${styles.hero}`}>
      <div className={styles.heroBackground}>
        <video autoPlay muted loop playsInline>
          <source src={video} type="video/mp4" />
        </video>
        <div className={styles.overlay}></div>
      </div>

      <div className={`container ${styles.heroContent}`}>
        <div className="row">
          <div className="col-lg-8">
            <div
              className={styles.heroText}
              data-aos="fade-up"
              data-aos-delay="100"
            >
              <span className={styles.tagline}>
                Experience Culinary Excellence
              </span>
              <h1 className={styles.heroTitle}>Enjoy Every Moment at Ultima</h1>
              <p className={styles.heroDescription}>
                Indulge in flavorful local and continental dishes prepared with
                care and creativity. From wholesome, Healthy & Delicious (HD)
                meals to refreshing dining moments in a warm ambience, Ultima
                Restaurant & Lounge offers an experience that feels just like
                your second kitchen.
              </p>
              <div
                className={styles.heroActions}
                data-aos="fade-up"
                data-aos-delay="200"
              >
                <a href="#hero" className={`btn ${styles.btnPrimary}`}>
                  Book a Table
                </a>
                <a href="#menu" className={`btn ${styles.btnOutline}`}>
                  View Menu
                </a>
              </div>
              <div
                className={styles.heroFeatures}
                data-aos="fade-up"
                data-aos-delay="300"
              >
                <div className={styles.featureItem}>
                  <FaRegClock size={30} className={styles.icon} />
                  <div className={styles.featureText}>
                    <span className={styles.label}>Open Daily</span>
                    <span className={styles.value}>08:00 AM - 10:00 PM</span>
                  </div>
                </div>
                <div className={styles.featureItem}>
                  <GrLocation size={30} className={styles.icon} />
                  <div className={styles.featureText}>
                    <span className={styles.label}>Location</span>
                    <span className={styles.value}>Old Bodija, Ibadan</span>
                  </div>
                </div>
                <div className={styles.featureItem}>
                  <IoCall size={30} className={styles.icon} />
                  <div className={styles.featureText}>
                    <span className={styles.label}>Reservations</span>
                    <span className={styles.value}>0803 422 7575</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-4">
            <div
              className={styles.bookingCard}
              data-aos="fade-left"
              data-aos-delay="200"
            >
              <h3>Make a Reservation</h3>
              <form
                action="forms/book-a-table.php"
                method="post"
                className={styles.phpEmailForm}
              >
                <div className="row gy-3">
                  <div className="col-md-6">
                    <input
                      type="text"
                      name="name"
                      className={`form-control ${styles.formControl}`}
                      placeholder="Your Name"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="email"
                      name="email"
                      className={`form-control ${styles.formControl}`}
                      placeholder="Your Email"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="tel"
                      name="phone"
                      className={`form-control ${styles.formControl}`}
                      placeholder="Your Phone"
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <select name="people" className="form-control" required>
                      <option value="">Guests</option>
                      <option value="1">1 Person</option>
                      <option value="2">2 People</option>
                      <option value="3">3 People</option>
                      <option value="4">4 People</option>
                      <option value="5">5+ People</option>
                    </select>
                  </div>
                  <div className="col-md-6">
                    <input
                      type="date"
                      name="date"
                      className={`form-control ${styles.formControl}`}
                      required
                    />
                  </div>
                  <div className="col-md-6">
                    <input
                      type="time"
                      name="time"
                      className={`form-control ${styles.formControl}`}
                      required
                    />
                  </div>
                  <div className="col-12">
                    <textarea
                      name="message"
                      className={`form-control ${styles.formControl}`}
                      rows="3"
                      placeholder="Special requests or dietary restrictions"
                    ></textarea>
                  </div>
                  <div className="col-12">
                    <div className={styles.loading}>Loading</div>
                    <div className={styles.errorMessage}></div>
                    <div className={styles.sentMessage}>
                      Your reservation request has been sent. We'll contact you
                      shortly!
                    </div>
                    <button
                      type="submit"
                      className={`btn ${styles.btnPrimary} w-100`}
                    >
                      Reserve Now
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* <div
        className={styles.scrollIndicator}
        data-aos="fade-up"
        data-aos-delay="400"
      >
        <div className={styles.scrollText}>Scroll to Explore</div>
        <div className={styles.scrollArrow}>
          <i className="bi bi-chevron-down"></i>
        </div>
      </div> */}
    </section>
  );
}
