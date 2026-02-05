import { NavLink, useLocation } from "react-router-dom";
import styles from "./Menu.module.css";
import { useState } from "react";
function Menu({ setIsMenuOpen, refForMenu, aboutRefAtr }) {
  const location = useLocation();
  const [isVisible, setIsVisible] = useState(true);
  const [activeIcon, setActiveIcon] = useState("home");
  if (location.pathname !== "/" && isVisible != false) {
    setIsVisible(false);
  }

  const scrollToSection = () => {
    setIsMenuOpen(false);
    aboutRefAtr.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className={styles.menuBody} ref={refForMenu}>
      <div className={styles.crossIcon}>
        <img
          src="/icons/cross.png"
          alt=""
          onClick={() => setIsMenuOpen((e) => !e)}
        />
      </div>
      <div className={styles.menuItemsContainer}>
        <NavLink
          className={({ isActive }) => {
            if (isActive) {
              setActiveIcon("home");
              return `${styles.menuItem} ${styles.active} ${styles.activeLink}`;
            } else {
              return `${styles.menuItem} ${styles.disableLink}`;
            }
          }}
          to={"/"}
        >
          <h4>Home</h4>
          <img
            src={
              activeIcon == "home"
                ? "/icons/top-right.png"
                : "/icons/upperRightArrow2.png"
            }
            alt=""
          />
        </NavLink>
        <NavLink
          className={
            isVisible
              ? `${styles.menuItem} ${styles.disableLink}`
              : `${styles.menuItem} ${styles.disable} ${styles.disableLink}`
          }
          onClick={scrollToSection}
        >
          <h4>About</h4>
          <img src="/icons/upperRightArrow2.png" alt="" />
        </NavLink>
        <NavLink
          className={({ isActive }) => {
            if (isActive) {
              setActiveIcon("work");
              return `${styles.menuItem} ${styles.active} ${styles.activeLink}`;
            } else {
              return `${styles.menuItem} ${styles.disableLink}`;
            }
          }}
          to={"/recentWork"}
        >
          <h4>Work</h4>
          <img
            src={
              activeIcon == "work"
                ? "/icons/top-right.png"
                : "/icons/upperRightArrow2.png"
            }
            alt=""
          />
        </NavLink>
      </div>
      <div className={styles.socialIconContainer}>
        <a
          href={"https://github.com/389arshad"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/icons/github2.png" alt="" />
        </a>
        <a
          href={"https://www.linkedin.com/in/arshad-khan-99542b338"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/icons/linkedin2.png" alt="" />
        </a>
        <a
          href={"https://www.instagram.com/dev_arsh_786/"}
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="/icons/instagram2.png" alt="" />
        </a>
      </div>
    </div>
  );
}

export default Menu;
