import type { ButtonProps } from "../../types";



const Button = ({ children, isLoading, ...props }:ButtonProps) => {
  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`
        btn-primary
        ${isLoading ? "bg-blue-400" : "bg-primary hover:bg-blue-600/15 "}
        ${props.disabled ? "opacity-50 cursor-not-allowed" : ""}
      `}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
};

export default Button;
