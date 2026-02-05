import { Link } from "react-router-dom";
import styles from "./HavingSkillsComponent.module.css";
function HavingSkillsComponent({ text, type, setActiveTopic }) {
  const setTheActiveTopic = () => {
    if (text == "About Me") setActiveTopic("aboutMe");
    else if (text == "Experience") setActiveTopic("experience");
    else setActiveTopic("skills");
  };
  return (
    <Link
      className={`${styles.commStyle} ${
        type === 1 ? styles.blackColor : styles.whiteColor
      }`}
      onClick={setTheActiveTopic}
    >
      {text}
      {type === 1 ? (
        <img
          src="/icons/upperRightArrow2.png"
          alt="arrow icon"
          className={styles.arrowIcon}
        />
      ) : (
        <img
          src="/icons/upperRightArrow.png"
          alt="arrow icon"
          className={styles.arrowIcon}
        />
      )}
    </Link>
  );
}

export default HavingSkillsComponent;
