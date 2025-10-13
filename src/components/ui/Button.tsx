import type { ButtonProps } from "../../types";



const Button = ({ children, isLoading, ...props }:ButtonProps) => {
  return (
    <button
      {...props}
      disabled={isLoading || props.disabled}
      className={`
        btn-primary text-white
        ${isLoading ? "bg-blue-400" : "bg-primary"}
        ${props.disabled ? "opacity-50 cursor-not-allowed" : "hover:bg-blue-600/15 hover:text-blue-600"}
      `}
    >
      {isLoading ? "Loading..." : children}
    </button>
  );
};

export default Button;
