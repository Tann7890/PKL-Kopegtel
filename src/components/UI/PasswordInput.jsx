import { useState } from "react";
import { FaEye, FaEyeSlash, FaLock } from "react-icons/fa";

const PasswordInput = ({ value, onChange }) => {
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="mb-4 text-sm relative flex items-center border border-[#B8A47E] rounded-xl transition-all duration-300">
      <FaLock className="text-[#736953] mx-3" />
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        className="w-full px-4 py-2 border-0 focus:outline-none"
        value={value}
        onChange={onChange}
        required
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-4 text-[#736953] hover:text-[#4D4D4D] transition-all duration-300"
      >
        {showPassword ? <FaEyeSlash /> : <FaEye />}
      </button>
    </div>
  );
};
export default PasswordInput;
