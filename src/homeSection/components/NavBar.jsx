import styles from "./NavBar.module.css";
function NavBar({ setIsMenuOpen }) {
  return (
    <div className={styles.navBar}>
      <h2>Logo</h2>
      <div className={styles.textAndIconsContainer}>
        <h4>Let's talk</h4>
        <img
          src="/icons/upperRightArrow.png"
          alt=""
          className={styles.lineIcon}
        />
        <div className={styles.iconContainer}>
          <img
            src="/icons/lines.png"
            alt=""
            className={styles.rightArrowIcon}
            onClick={() => setIsMenuOpen((e) => !e)}
          />
        </div>
      </div>
    </div>
  );
}

export default NavBar;
