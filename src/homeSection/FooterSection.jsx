import styles from "./FooterSection.module.css";
import sendEmail from "./fuctions/sendMail";
function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };
  return (
    <div className={styles.footerSection}>
      <div className={styles.colabInfoContainer}>
        <div className={styles.colabInvitAndSocialLink}>
          <h1>
            <span></span>Let's work together
          </h1>
          <div className={styles.socialIconsContainer}>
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
        <div className={styles.contactInfoCard} onClick={sendEmail}>
          <h1>Looking for Professional Developer</h1>
          <div>
            <h2>devarsh389@gmail.com</h2>
            <img src="/icons/upperRightArrow2.png" alt="upper right arrow" />
          </div>
        </div>
        <div className={styles.contactInfoCard}>
          <h1>Want personal Consultancy</h1>
          <div>
            <a href="tel:+919691522234">
              <h2>+919691522234</h2>
              <img src="/icons/upperRightArrow2.png" alt="upper right arrow" />
            </a>
          </div>
        </div>
      </div>
      <div className={styles.copyRightContainer}>
        <h3> &#169;2026 Developed By Arshad Khan and all rights reserved</h3>
        <button onClick={scrollToTop}>
          Back to Top <img src="/icons/upArrow.png" alt="" />
        </button>
      </div>
    </div>
  );
}

export default FooterSection;
