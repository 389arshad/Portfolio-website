import { NavLink } from "react-router-dom";
import ApplicationTypeComponent from "./components/ApplicationTypeComponent";
import styles from "./SixthSection.module.css";
function SixthSection() {
  const loanProStates = {
    image: "/images/loanPro.jpg",
    mobileV1: "/images/loanPro_mobileV1.jpeg",
    mobileV2: "/images/loanPro_mobileV2.jpeg",
    name: "LoanPro",
    websiteType: "Full Stack Website",
    websitePurpose: "Loan Providing Service",
    techUse: "HTML5, CSS Module, React, Spring Boot",
    webLink: "https://loanprov.netlify.app/",
  };
  const nexterStates = {
    image: "/images/nexter.jpg",
    mobileV1: "/images/nexter_mobileV1.jpeg",
    mobileV2: "/images/nexter_mobileV2.jpeg",
    name: "Nexter",
    websiteType: "Static Website",
    websitePurpose: "To Showcase Real State Properties",
    techUse: "HTML5, CSS3, JavaScript",
    webLink: "https://incandescent-kleicha-e13286.netlify.app/",
  };

  return (
    <div className={styles.sixthSection}>
      <h3>Portfolio</h3>
      <h1>
        My recent{" "}
        <span className={styles.workText}>
          <span></span>work
        </span>
      </h1>
      <div className={styles.projContainer}>
        <div className={styles.projFirstContainer}>
          <NavLink
            to={"/websiteDetails"}
            state={loanProStates}
            className={`${styles.childOfProjContainer} ${styles.firstChild}`}
          >
            <picture>
              <source
                media="(max-width: 940px)"
                srcSet="/images/loanPro-940.webp"
              />
              <source
                media="(max-width: 994px)"
                srcSet="/images/loanPro-994.webp"
              />
              <source
                media="(max-width: 940px)"
                srcSet="/images/loanPro-940.webp"
              />
              <source
                media="(max-width: 994px)"
                srcSet="/images/loanPro-994.webp"
              />
              <source
                media="(max-width: 940px)"
                srcSet="/images/loanPro-940.webp"
              />
              <source
                media="(max-width: 994px)"
                srcSet="/images/loanPro-994.webp"
              />
              <img src="/images/loanPro-desktop.webp" alt="" />
            </picture>
          </NavLink>
          <div className={styles.applicationTypeContainer}>
            <ApplicationTypeComponent type={"Web Application"} />
            <ApplicationTypeComponent type={"Development"} />
          </div>
          <div className={styles.proDescAndicon}>
            <h2>LoanPro is a loan Providing Application</h2>
            <NavLink
              to={"/websiteDetails"}
              state={loanProStates}
              className={styles.link}
            >
              <img src="/icons/upperRightArrow.png" alt="black arrow icon" />
            </NavLink>
          </div>
        </div>
        <div className={styles.projFirstContainer}>
          <NavLink
            to={"/websiteDetails"}
            state={nexterStates}
            className={`${styles.childOfProjContainer} ${styles.secondChild}`}
          >
            <img src="/images/nexter.jpg" alt="" />
          </NavLink>
          <div className={styles.applicationTypeContainer}>
            <ApplicationTypeComponent type={"Web Application"} />
            <ApplicationTypeComponent type={"Development"} />
          </div>
          <div className={styles.proDescAndicon}>
            <h2>Nexter is a real estate based web application</h2>
            <NavLink
              to={"/websiteDetails"}
              state={nexterStates}
              className={styles.link}
            >
              <img src="/icons/upperRightArrow.png" alt="black arrow icon" />
            </NavLink>
          </div>
        </div>
      </div>
      <NavLink to={"/recentWork"} className={styles.linkToRecentWorkPage}>
        {/* <button> */}
        View All Projects <img src="/icons/upperRightArrow2.png" alt="" />
        {/* </button> */}
      </NavLink>
    </div>
  );
}

export default SixthSection;
