import PropTypes from "prop-types";

const Button = ({
  variant = "primary",
  children,
  className = "",
  disabled = false,
  ...props
}) => {
  const baseStyles =
    "px-6 py-2 rounded-md font-semibold transition-all ease-in-out duration-300 text-xs md:text-sm";
  const variants = {
    primary: "bg-primary text-white hover:opacity-80",
    secondary:
      "border bg-black border-primary text-white hover:bg-primary hover:text-white",
  };

  const disabledStyles = disabled ? "opacity-50 cursor-not-allowed" : "";

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${disabledStyles} ${className}`}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
};

Button.propTypes = {
  variant: PropTypes.oneOf(["primary", "secondary"]),
  children: PropTypes.node.isRequired,
  className: PropTypes.string,
  disabled: PropTypes.bool,
};

export default Button;
