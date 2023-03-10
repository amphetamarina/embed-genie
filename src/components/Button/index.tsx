import React, { useState } from "react";
import styles from "./Button.module.css";

type ButtonProps = {
  label: string;
};

function Button(props: ButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleClick = () => {
    setIsLoading(true);
    fetch("/api/embed")
      .then((response) => response.json())
      .then((data) => {
        console.log(data); // Replace this with the desired functionality
        setIsLoading(false);
      })
      .catch((error) => {
        console.error(error);
        setIsLoading(false);
      });
  };

  return (
    <button className={styles.button} onClick={handleClick} disabled={isLoading}>
      {isLoading ? "Loading..." : props.label}
    </button>
  );
}

export default Button;
