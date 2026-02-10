const Button = ({ children, onClick, type = "button", className }) => {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`cursor-pointer px-4 py-2 font-semibold transition-all duration-300 transform ${className}`}
    >
      {children}
    </button>
  );
};
export default Button;
