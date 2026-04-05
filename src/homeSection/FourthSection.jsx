import styles from "./FourthSection.module.css";
function FourthSection() {
  return (
    <div className={styles.fourthSection}>
      <h3 className={styles.helloText}>Hello I'm</h3>
      <h1 className={styles.introText}>
        Arshad Khan, FullStack Website Developer
      </h1>
      <h3 className={styles.basedText}>Based in India</h3>
      <p className={styles.intoDescription}>
        I'm a full-stack web developer with strong expertise in building
        scalable frontend and backend applications. I specialize in creating
        efficient, user-friendly solutions and have a solid understanding of
        database design to ensure reliable and well-structured systems.
      </p>
      <div className={styles.experienceContainer}>
        <div className={styles.experienceDetails}>
          <h1>50+</h1>
          <h3>Projects</h3>
        </div>
        <div className={styles.experienceDetails}>
          <h1>30+</h1>
          <h3>Jobs done successfully</h3>
        </div>
      </div>
      <div className={styles.resumeRelatedLinkContainer}>
        <a
          className={styles.resumeDowBtn}
          href="/resume/My-Resume.pdf"
          download="Arshad_Khan_Resume.pdf"
        >
          Download My Resume <img src="/icons/upperRightArrow2.png" alt="" />
        </a>
        <a
          className={styles.resumeDowBtn}
          href="/resume/My-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          View My Resume <img src="/icons/upperRightArrow2.png" alt="" />
        </a>
      </div>
    </div>
  );
}

export default FourthSection;
