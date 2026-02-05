import styles from "./Feedback.module.css";
function Feedback({ message, clientName }) {
  return (
    <div className={styles.testimonialMessage}>
      <img src="/icons/double-quotes.png" alt="double-quotes icon" />
      <p>{message}</p>
      <div className={styles.clientName}>
        <span></span>
        <h2>{clientName}</h2>
      </div>
    </div>
  );
}

export default Feedback;
