import Feedback from "./components/Feedback";
import PricingPlanComponent from "./components/PricingPlanComponent";
import styles from "./SeventhSection.module.css";
function SeventhSection() {
  return (
    <div className={styles.seventhSection}>
      <div className={styles.clientTestimonialContainer}>
        <div className={styles.headingContainer}>
          <h2>Testimonial</h2>
          <div className={styles.heading}>
            <span></span>
            <h1>
              Client <br /> feedback
            </h1>
          </div>
        </div>
        <div className={styles.testimonialContainer}>
          <Feedback
            message={
              "Arshad did an excellent job building my portfolio website. The design is clean, professional, and works smoothly across devices. He was responsive and easy to work with. Highly recommended."
            }
            clientName={"Rama Sahu"}
          />
          <Feedback
            message={
              "Arshad developed a smooth and well-structured e-commerce website for us. The site is fast, user-friendly, and easy to manage. He understood our business needs and delivered exactly what we wanted. Very satisfied with his work."
            }
            clientName={"Sudhansu verma"}
          />
          <Feedback
            message={
              "Arshad built a clean and engaging product rollout website that perfectly showcased our product. The layout, performance, and user experience were excellent. He delivered on time and was great to work with."
            }
            clientName={"Ankita Singh"}
          />
        </div>
      </div>
      <div className={styles.horizontalBar}></div>
      <div className={styles.princingPlan}>
        <h2>Pricing</h2>
        <div className={styles.paragraph}>
          <p>
            Stay chill and pick your{" "}
            <span className={styles.planText}>
              <span></span>plan
            </span>
          </p>
          <button>
            contact for custom project{" "}
            <img src="/icons/upperRightArrow2.png" alt="" />
          </button>
        </div>
      </div>
      <div className={styles.pricingComponentContainer}>
        <PricingPlanComponent
          workType="Basic"
          hourlyRate="10"
          maxHour="20"
          hourPerWeek="10"
        />
        <PricingPlanComponent
          workType="Premium"
          hourlyRate="15"
          maxHour="30"
          hourPerWeek="15"
        />
        <PricingPlanComponent
          workType="Platinum"
          hourlyRate="20"
          maxHour="40"
          hourPerWeek="20"
        />
        <div className={styles.paragraph2}>
          <button>
            contact for custom project{" "}
            <img src="/icons/upperRightArrow2.png" alt="" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default SeventhSection;
