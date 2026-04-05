import { NavLink } from "react-router-dom";
import FooterSection from "../homeSection/FooterSection";
import NavBar from "../homeSection/components/NavBar";
import styles from "./RecentWorkSection.module.css";
import Menu from "../homeSection/components/Menu";
import { useEffect, useRef, useState } from "react";
import ImageLoaderComponent from "../component/ImageLoaderComponent";
function RecentWorkSection() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menu = useRef({});

  const closeIfOutSideMenuClick = (e) => {
    // console.log(!menu.current.contains(e.target));
    if (!menu.current.contains(e.target)) {
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    isMenuOpen
      ? (document.body.style.overflow = "hidden")
      : (document.body.style.overflow = "");
  }, [isMenuOpen]);

  return (
    <>
      <NavBar setIsMenuOpen={setIsMenuOpen} />
      {isMenuOpen && (
        <div className={styles.menuContainer} onClick={closeIfOutSideMenuClick}>
          <Menu setIsMenuOpen={setIsMenuOpen} refForMenu={menu} />
        </div>
      )}
      <div className={styles.recentWorkSection}>
        <div className={styles.portfolioHeading}>
          <h4>Portfolio</h4>
          <h1>
            My recent{" "}
            <span>
              <span></span>work
            </span>
          </h1>
        </div>
        <div className={styles.portfolioWebsiteContainer}>
          <NavLink
            to={"/websiteDetails"}
            className={styles.websiteImageContainer}
            state={{
              image: "/images/nexter.jpg",
              mobileV1: "/images/nexter_mobileV1.jpeg",
              mobileV2: "/images/nexter_mobileV2.jpeg",
              name: "Nexter",
              description:
                "Nexter is a real estate-themed static website that I developed in 2023 as part of my learning and practice. While building this project, I strengthened my understanding of core CSS concepts such as Flexbox and Grid, along with other advanced layout techniques. I also gained hands-on experience working with Sass as a CSS preprocessor, which helped me write more structured, maintainable, and scalable styles. Overall, this project significantly enhanced my frontend development skills and deepened my understanding of modern web design principles.",
              websiteType: "Static Website",
              websitePurpose: "To Showcase Real State Properties",
              techUse: "HTML5, CSS3, JavaScript",
              webLink: "https://incandescent-kleicha-e13286.netlify.app/",
            }}
          >
            <span title="Nexter Website">
              {/* <img src="/images/nexter.jpg" alt="" /> */}
              <ImageLoaderComponent src={"/images/nexter.jpg"} />
            </span>
          </NavLink>
          <NavLink
            to={"/websiteDetails"}
            className={styles.websiteImageContainer}
            state={{
              image: "/images/trillo.jpg",
              name: "Trillo",
              description:
                "Trillo is a modern UI-based static website that I developed in 2022 as part of my frontend practice and skill enhancement. While building this project, I gained a deeper understanding of CSS layouts and design principles, with a strong focus on CSS animations and transitions to create smooth and interactive user experiences. I also improved my ability to structure responsive and visually appealing interfaces. This project played a key role in refining my frontend development skills and strengthening my understanding of modern web styling techniques.",
              websiteType: "Static Website",
              websitePurpose: "Flight Booking frontend",
              techUse: "HTML5, CSS3, JavaScript",
            }}
          >
            <span title="Trillo website">
              <ImageLoaderComponent src={"/images/trillo.jpg"} />
              {/* <img src="/images/trillo.jpg" alt="" /> */}
            </span>
          </NavLink>
          <NavLink
            to={"/websiteDetails"}
            className={styles.websiteImageContainer}
            state={{
              image: "/images/loanPro-1500.webp",
              mobileV1: "/images/loanPro_mobileV1.jpeg",
              mobileV2: "/images/loanPro_mobileV2.jpeg",
              name: "LoanPro",
              description:
                "This is a full-stack web application that I have fully designed and am currently developing. I have independently conceptualized the architecture, user experience, and visual design of the platform, ensuring a modern, intuitive, and responsive interface. I have successfully completed the entire frontend and UI development, focusing on clean design, usability, and performance. Currently, I am working on building and integrating the backend, where I am implementing core business logic, database management, and server-side functionality to make the application fully functional and scalable.",
              websiteType: "Full Stack Website",
              websitePurpose: "Loan Providing Service",
              techUse: "HTML5, CSS Module, React, Spring Boot",
              webLink: "https://loanprov.netlify.app/",
            }}
          >
            <span title="LoanPro Website">
              <ImageLoaderComponent src={"/images/loanPro-1500.webp"} />
              {/* <img src="/images/loanPro.jpg" alt="" /> */}
            </span>
          </NavLink>
        </div>
      </div>
      <FooterSection />
    </>
  );
}

export default RecentWorkSection;
