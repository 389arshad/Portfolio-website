import { useState } from "react";
import styles from "./ImageLoaderComponent.module.css";
const ImageLoaderComponent = ({ src }) => {
  const [loading, setLoading] = useState(true);
  return (
    <>
      {loading && <div className={styles.loader}></div>}

      <img
        src={src}
        onLoad={() => setLoading(false)}
        onError={() => setLoading(false)}
      />
    </>
  );
};
export default ImageLoaderComponent;
