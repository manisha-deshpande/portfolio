import React from "react";

// Renders the light-theme logo, plus the dark-theme logo when one is given.
// Which one shows is decided in CSS from body[data-theme], so it switches live.
export default function ThemeLogo({ light, dark, alt = "Company Logo", className = "" }) {
  return (
    <>
      <img className={`theme-logo theme-logo-light ${className}`} src={light} alt={alt} />
      <img
        className={`theme-logo theme-logo-dark ${className}`}
        src={dark || light}
        alt=""
        aria-hidden="true"
      />
    </>
  );
}
