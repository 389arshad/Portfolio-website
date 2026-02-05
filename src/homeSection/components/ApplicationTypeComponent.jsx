import styles from "./ApplicationTypeComponent.module.css";
function ApplicationTypeComponent({ type }) {
  return <div className={styles.style}>{type}</div>;
}

export default ApplicationTypeComponent;
