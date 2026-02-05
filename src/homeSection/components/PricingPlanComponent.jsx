import styles from "./PricingPlanComponent.module.css";
function PricingPlanComponent({ workType, hourlyRate, maxHour, hourPerWeek }) {
  return (
    <div className={styles.pricingContainer}>
      <div className={styles.workType}>
        <h2>{workType}</h2>
        <h3>${hourlyRate}/h</h3>
      </div>
      <div className={styles.hourlyInfoContainer}>
        <h3>{maxHour} hrs</h3>
        <div>
          <p>{hourPerWeek} hours per week</p>
          <img src="/icons/upperRightArrow.png" alt="" />
        </div>
      </div>
    </div>
  );
}

export default PricingPlanComponent;
