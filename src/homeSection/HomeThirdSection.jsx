import FourthSection from "./FourthSection";
import styles from "./HomeThirdSection.module.css";
function HomeThirdSection() {
  return (
    <div className={styles.parentOfThirdAndForthSection}>
      <div className={styles.thirdSectionBody}>
        <div className={styles.thirdSectionSec1st}>
          <div className={styles.imageContainer}>
            <img src="/images/profilePic.webp" alt="" />
            <div className={`${styles.comStyle} ${styles.divBack}`}></div>
            <div className={`${styles.comStyle} ${styles.divFront}`}></div>
          </div>
        </div>
        <div className={styles.thirdSectionSec2nd}>
          <div>
            <div className={styles.yearAndCircleContainer}>
              <span></span>
              <h1 className={styles.yearsContainer}>2+</h1>
            </div>
            <h2 className={styles.experienceTextContainer}>
              Years of <br></br>Experience
            </h2>
          </div>
        </div>
      </div>
      <FourthSection />
    </div>
  );
}

export default HomeThirdSection;
