import React from "react";

const Button = ({ className, type, disabled,label,onClick }) => {
    
  return (
    <>
      <button type={type} onClick={onClick} disabled={disabled} className={className}>
        {label}
      </button>
    </>
  );
};

export default Button;
