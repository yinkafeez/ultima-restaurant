import { useState } from "react";
import styles from "./Menu.module.css";

import starter1 from "../../images/restaurant/starter-1.webp";
import starter3 from "../../images/restaurant/starter-3.webp";
import main2 from "../../images/restaurant/main-2.webp";
// import main6 from "../../images/restaurant/main-6.webp";
import dessert4 from "../../images/restaurant/dessert-4.webp";
import dessert9 from "../../images/restaurant/dessert-9.webp";
import drink2 from "../../images/restaurant/drink-2.webp";

// Data for all menu cards
const menuData = [
  {
    id: 1,
    filter: "filter-starters",
    imgSrc: starter1,
    alt: "Appetizer",
    badges: [{ type: "badgeVegetarian", text: "V" }],
    price: "NGN 2,000",
    title: "Prosciutto-Wrapped Asparagus",
    description:
      "Vivamus tempor magna et tempus elementum. Sed consequat libero vel mauris cursus.",
    spiceLevel: 3,
  },
  {
    id: 2,
    filter: "filter-starters",
    imgSrc: starter3,
    alt: "Appetizer",
    badges: [{ type: "badgeSeafood", text: "SF" }],
    price: "NGN 2,000",
    title: "Seared Scallops with Cauliflower",
    description:
      "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac.",
    spiceLevel: 1,
  },
  {
    id: 3,
    filter: "filter-main",
    featured: true,
    imgSrc: main2,
    alt: "Main Course",
    badges: [{ type: "badgeChef", text: "Chef's Choice" }],
    price: "NGN 2,000",
    title: "Herb-Crusted Rack of Lamb",
    description:
      "Mauris auctor nulla et felis tempor, eu consectetur ante vulputate non.",
    spiceLevel: 2,
  },
  {
    id: 7,
    filter: "filter-drinks",
    imgSrc: drink2,
    alt: "Beverage",
    badges: [{ type: "badge-alcoholic", text: "21+" }],
    price: "NGN 2,000",
    title: "Elderflower Gin Fizz",
    description:
      "Nulla facilisi morbi tempus iaculis urna id volutpat lacus laoreet non.",
    spiceLevel: 0,
  },
  {
    id: 5,
    filter: "filter-dessert",
    imgSrc: dessert4,
    alt: "Dessert",
    badges: [{ type: "badgeSignature", text: "Signature" }],
    price: "NGN 2,000",
    title: "Salted Caramel Cheesecake",
    description:
      "Cras fermentum odio eu feugiat luctus. Aliquam erat volutpat sed bibendum.",
    spiceLevel: 0,
  },
  {
    id: 6,
    filter: "filter-dessert",
    imgSrc: dessert9,
    alt: "Dessert",
    badges: [{ type: "badgeVegan", text: "VG" }],
    price: "NGN 2,000",
    title: "Dark Chocolate Avocado Mousse",
    description:
      "Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere.",
    spiceLevel: 0,
  },
];

const navItems = [
  { id: 1, title: "All Dishes" },
  { id: 2, title: "Appetizer" },
  { id: 3, title: "Main Course" },
  { id: 4, title: "Dessert" },
  { id: 5, title: "Beverage" },
];

// Helper function to render spice level dots
const renderSpiceLevel = (level, totalDots = 3) => {
  const dots = [];
  for (let i = 1; i <= totalDots; i++) {
    dots.push(
      <span
        key={i}
        className={`${styles.spiceDot} ${i <= level ? styles.active : ""}`}
      ></span>
    );
  }
  return <div className={styles.spiceLevel}>{dots}</div>;
};

export default function Menu() {
  const [selectedTitle, setSelectedTitle] = useState("All Dishes");
  const [filterMenu, setFilterMenu] = useState(menuData);

  // handle filter cards
  function filterMenuData(title) {
    setSelectedTitle(title);

    if (title !== "All Dishes") {
      const filtered = menuData.filter((menu) =>
        menu.alt === title ? title : null
      );
      setFilterMenu(filtered);
    } else if (title === "All Dishes") setFilterMenu(menuData);
  }

  return (
    <section id="menu" className={` ${styles.menu}`}>
      {/* Section Title */}
      <div className={`container  ${styles.sectionTitle}`} data-aos="fade-up">
        <span className={styles.descriptionTitle}>Menu</span>
        <h2>Menu</h2>
        <p>
          Necessitatibus eius consequatur ex aliquid fuga eum quidem sint
          consectetur velit
        </p>
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div
          className={styles.isotopeLayout}
          data-default-filter="*"
          data-layout="masonry"
          data-sort="original-order"
        >
          <div
            className={`${styles.menuFilters} isotope-filters mb-5`}
            data-aos="fade-up"
            data-aos-delay="200"
          >
            {navItems.map((item) => (
              <p
                key={item.id}
                onClick={() => filterMenuData(item.title)}
                className={
                  selectedTitle === item.title ? styles.active : styles.inActive
                }
              >
                {item.title}
              </p>
            ))}
          </div>

          <div
            className={`${styles.menuGrid} isotope-container row gy-5`}
            data-aos="fade-up"
            data-aos-delay="300"
          >
            {filterMenu.map((item) => (
              <div
                key={item.id}
                className={`col-xl-4 col-lg-6 isotope-item ${item.filter}`}
              >
                <div
                  className={`${styles.menuCard} ${
                    item.featured ? styles.featured : ""
                  }`}
                >
                  <div className={styles.menuCardImage}>
                    <img
                      src={item.imgSrc}
                      alt={item.alt}
                      className="img-fluid"
                    />
                    <div className={styles.dietaryBadges}>
                      {item.badges.map((badge, index) => (
                        <span key={index} className={`${styles[badge.type]}`}>
                          {badge.text}
                        </span>
                      ))}
                    </div>
                    <div className={styles.priceOverlay}>{item.price}</div>
                  </div>
                  <div className={styles.menuCardContent}>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                    {renderSpiceLevel(item.spiceLevel)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
