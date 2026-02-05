import { useState } from "react";
import HavingSkillsComponent from "./components/HavingSkillsComponent";
import styles from "./FifthSection.module.css";
function FifthSection({ aboutRefAtr }) {
  const [activeTopic, setActiveTopic] = useState("aboutMe");
  return (
    <div className={styles.fifthSection} ref={aboutRefAtr}>
      <div className={styles.introDetailsLink}>
        <div className={styles.headingContainer}>
          <h3>Resume</h3>
          <div className={styles.headingAndSpanContainer}>
            <span></span>
            <h1>All over my details find here...</h1>
          </div>
        </div>
        <div className={styles.forMob}>
          <HavingSkillsComponent
            text={"About Me"}
            type={activeTopic == "aboutMe" ? 1 : 2}
            setActiveTopic={setActiveTopic}
          />
          <HavingSkillsComponent
            text={"Experience"}
            type={activeTopic == "experience" ? 1 : 2}
            setActiveTopic={setActiveTopic}
          />
          <HavingSkillsComponent
            text={"Skills"}
            type={activeTopic == "skills" ? 1 : 2}
            setActiveTopic={setActiveTopic}
          />
        </div>
      </div>
      <div className={styles.introDetailsContainer}>
        {activeTopic == "aboutMe" ? (
          <div>
            {" "}
            <h2>Based in India</h2>
            <p>
              Hi, I’m Arshad Khan, a passionate Full Stack Web Developer and
              Database Developer from India. I specialize in building scalable,
              efficient web applications by combining strong frontend and
              backend development skills with well-structured, optimized
              database design. I enjoy turning complex problems into simple,
              reliable solutions.
            </p>
            <div className={styles.personalDetails}>
              <div>
                <h4>Name</h4>
                <p>Arshad khan</p>
              </div>
              <div>
                <h4>Nationality</h4>
                <p>Indian</p>
              </div>
              <div>
                <h4>Email</h4>
                <p>devarsh389@gmail.com</p>
              </div>
              <div>
                <h4>Experience</h4>
                <p>2+ Years</p>
              </div>
              <div>
                <h4>Freelance</h4>
                <p>Availabe</p>
              </div>
              <div>
                <h4>Language</h4>
                <p>Hindi, English</p>
              </div>
            </div>
          </div>
        ) : activeTopic == "experience" ? (
          <div>
            <h2>About My Experience</h2>
            <p>
              I have over two years of experience in full-stack web development,
              with more than three years of specialized experience in frontend
              development. I have successfully developed multiple web
              applications and possess strong expertise in building end-to-end
              full-stack solutions. I have worked across various types of web
              applications and am proficient in designing, developing, and
              delivering complete applications from concept to deployment.
            </p>
          </div>
        ) : (
          <div>
            <h2>About My Expertise</h2>
            <p>
              Over the years, I have gained in-depth knowledge and expertise in
              a wide range of web development technologies. Below, I have listed
              some of the key technologies that I have mastered and actively
              work with in building modern, high-quality web applications.
            </p>
            <div className={styles.skillContainer}>
              <h3>Java, </h3>
              <h3>Spring, </h3>
              <h3>Spring Boot, </h3>
              <h3>HTML5, </h3>
              <h3>CSS3, </h3>
              <h3>SAAS, </h3>
              <h3>JavaScript, </h3>
              <h3>React, </h3>
              <h3>MySql Database, </h3>
              <h3>Database Designing, </h3>
              <h3>Git & GitHub</h3>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default FifthSection;
