import { useEffect, useRef, useState } from "react";
import CircularText from "./components/CircularText";
import styles from "./HeroSection.module.css";
import NavBar from "./components/NavBar";
import Menu from "./components/Menu";
import { NavLink } from "react-router-dom";
import sendEmail from "./fuctions/sendMail";
const HeroSection = function ({ aboutRefAtr }) {
  const getRadius = () => {
    const width = window.innerWidth;

    if (width < 1210 && width > 1060) return 30;
    else if (width < 1060) return 20;
  };

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [radius, setRadius] = useState(getRadius());
  const menu = useRef({});

  useEffect(() => {
    const onResize = () => setRadius(getRadius());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [radius]);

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
  // const [element] = useRef();

  return (
    <div className={styles.heroContainer}>
      <NavBar setIsMenuOpen={setIsMenuOpen} />
      {isMenuOpen && (
        <div className={styles.menuContainer} onClick={closeIfOutSideMenuClick}>
          <Menu
            setIsMenuOpen={setIsMenuOpen}
            refForMenu={menu}
            aboutRefAtr={aboutRefAtr}
          />
        </div>
      )}
      <div className={styles.heroHeaderSection}>
        <div className={styles.section1}>
          <div className={styles.intro}>
            <span className={styles.line}></span>
            <h4>Hello, i'm ✌️</h4>
          </div>
          <div className={styles.name}>
            <span></span>
            <h1>
              Arshad<br></br>khan
            </h1>
          </div>
          <p className={styles.intoDis}>Website Developer | Based in India</p>
          <div className={styles.section1Btn}>
            <button className={styles.btn1} onClick={sendEmail}>
              Let's Talk{" "}
              <img
                src="/icons/upperRightArrow2.png"
                alt=""
                className={styles.btnIcon1}
              />
            </button>
            <NavLink to={"/recentWork"} className={styles.btn2}>
              My Work{" "}
              <img
                src="/icons/upperRightArrow.png"
                alt=""
                className={styles.btnIcon2}
              />
            </NavLink>
          </div>
          <div className={styles.socialMediaInfo}>
            <div className={styles.socialMediaFollowerQuan}>
              <span>1.2k+</span>
              <h4>Worldwide Client</h4>
            </div>

            <span className={styles.socialMediaInfoHorizontalLine}></span>
            <div className={styles.socialMediaIcons}>
              <a
                href={"https://github.com/389arshad"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/icons/github.png" alt="Github icon" />
              </a>
              <a
                href={"https://www.linkedin.com/in/arshad-khan-99542b338"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/icons/linkedin.png" alt="Linkedin icon" />
              </a>
              <a
                href={"https://www.instagram.com/dev_arsh_786/"}
                target="_blank"
                rel="noopener noreferrer"
              >
                <img src="/icons/instagram.png" alt="Instagram icon" />
              </a>
            </div>
          </div>
        </div>
        <div className={styles.section2}>
          <div className={styles.parentForProfileImgBackground}>
            <div className={styles.profileImgBackground}>
              <picture>
                <source
                  media="(max-width: 975px)"
                  srcSet="/images/person-7-for-1380.webp"
                />
                <source
                  media="(max-width: 985px)"
                  srcSet="/images/person-7-1130.webp"
                />
                <source
                  media="(max-width: 1060px)"
                  srcSet="/images/person-7-1060.webp"
                />
                <source
                  media="(max-width: 1130px)"
                  srcSet="/images/person-7-1130.webp"
                />
                <source
                  media="(max-width: 1380px)"
                  srcSet="/images/person-7-for-1380.webp"
                />
                <img src="/images/person-7.webp" alt="" />
              </picture>
            </div>
            <div className={styles.circularInvite}>
              <div className={styles.firstInnerCircule}>
                {radius == 30 ? (
                  <CircularText radius="42" fontSize="11" />
                ) : radius == 20 ? (
                  <CircularText radius="38" fontSize="10" />
                ) : (
                  <CircularText />
                )}
                <div className={styles.secondInnerCircule}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
