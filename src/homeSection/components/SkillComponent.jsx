import styles from "./SkillComponent.module.css";
function SkillComponent({ icon, title }) {
  return (
    <div className={styles.skillDetailsContainer}>
      <div className={styles.iconContainer}>
        <img src={icon} alt="" />
      </div>
      <h2>{title}</h2>
    </div>
  );
}

export default SkillComponent;
