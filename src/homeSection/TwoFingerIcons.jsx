import React from "react";

export function TwoFingerTapIcon({ size = 24, className = "", ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="8.5" cy="7.5" r="1.8" />
      <circle cx="12" cy="5.5" r="1.8" />
      <circle cx="15.5" cy="8" r="1.8" />
      <path d="M4 20c3-5 9-7 14-5" />
    </svg>
  );
}

export function TwoFingerSwipeIcon({ size = 24, className = "", ...props }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      {...props}
    >
      <circle cx="7.5" cy="9" r="1.8" />
      <circle cx="12.5" cy="9" r="1.8" />
      <path d="M3 18h14" />
      <path d="M17 15l3 3-3 3" />
    </svg>
  );
}

export default TwoFingerTapIcon;
