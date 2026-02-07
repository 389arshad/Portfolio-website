import styles from "./HomeSecondSection.module.css";
import SkillComponent from "./components/SkillComponent";
import sendEmail from "./fuctions/sendMail";
function HomeSecondSection() {
  return (
    <div className={styles.secondSectionBody}>
      <h4>Services</h4>
      <div className={styles.servicesHeading}>
        {" "}
        <span></span> <h1>My specialties</h1>
      </div>
      <p>
        I have a wide range of skills and expertise in various areas of web
        development. I know all aspects of web development, whether it's
        frontend, backend or database.
      </p>
      <div className={styles.skillsContainer}>
        <SkillComponent
          icon={"/icons/frontend.png"}
          title="Frontend Development"
        />
        <SkillComponent
          icon={"/icons/backend.png"}
          title="Backend Development"
        />
        <SkillComponent icon={"/icons/database.png"} title="Database Design" />
      </div>
      <div className={styles.contactContainer} onClick={sendEmail}>
        <img src="/icons/upperRightArrow2.png" alt="arrow icon" />
        <h4 className={styles.sayHelloTextt}>Say Hello!</h4>
        <h4 className={styles.emailText}>devarsh389@gmail.com</h4>
      </div>
    </div>
  );
}

export default HomeSecondSection;
