import { useLocation } from "react-router-dom";
import FooterSection from "../homeSection/FooterSection";
import NavBar from "../homeSection/components/NavBar";
import styles from "./PortfolioWebsiteDetails.module.css";
import { useEffect, useRef, useState } from "react";
import Menu from "../homeSection/components/Menu";
function PortfolioWebsiteDetails() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menu = useRef({});
  const { state } = useLocation();
  const {
    image,
    mobileV1,
    mobileV2,
    name,
    description,
    websiteType,
    techUse,
    websitePurpose,
    webLink,
  } = state;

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

  // console.log(mobileV1);
  return (
    <>
      <NavBar setIsMenuOpen={setIsMenuOpen} />
      {isMenuOpen && (
        <div className={styles.menuContainer} onClick={closeIfOutSideMenuClick}>
          <Menu setIsMenuOpen={setIsMenuOpen} refForMenu={menu} />
        </div>
      )}
      <div>
        <div className={styles.websiteContainer}>
          <div className={styles.websiteDetails}>
            <h1>{name} Website</h1>
            <div className={styles.websiteDetailsContainer}>
              <div>
                <h3>Website type</h3>
                <p>{websiteType}</p>
              </div>
              <div>
                <h3>Website Purpose</h3>
                <p>{websitePurpose}</p>
              </div>
              <div>
                <h3>Tools used to crate this website</h3>
                <p>{techUse}</p>
              </div>
            </div>
          </div>
          <img src={image} alt="" className={styles.websiteImg} />
        </div>
        <div className={styles.aboutWebsite}>
          <h1>Overview</h1>
          <p>{description}</p>
          <h2>Website Features</h2>
          <ol>
            <li>Connect Loan provider with loan seeker</li>
            <li>Fast loan approval</li>
            <li>No late fees</li>
            <li>No Registration fees</li>
            <li></li>
            <li></li>
          </ol>
        </div>
        {mobileV1 !== undefined && (
          <div className={styles.mobileVersionContainer}>
            <h2>Mobile Version of LoanPro</h2>
            <div className={styles.screenShootContainer}>
              <img src={mobileV1} alt="" />
              <img src={mobileV2} alt="" />
            </div>
          </div>
        )}

        {webLink !== undefined && (
          <div className={styles.linkContainer}>
            <h4>Link Of {name} Website</h4>
            <a href={webLink} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          </div>
        )}
      </div>
      <FooterSection />
    </>
  );
}

export default PortfolioWebsiteDetails;
