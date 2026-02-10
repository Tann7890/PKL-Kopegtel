import { FaUser } from "react-icons/fa";

const InputField = ({ label, type, value, onChange, placeholder }) => {
  return (
    <div className="text-sm mb-4 relative flex items-center border border-[#B8A47E] rounded-xl transition-all duration-300">
      <FaUser className="text-[#736953] mx-3" />
      <input
        type={type}
        placeholder="Username"
        className="w-full px-4 py-2 border-0 focus:outline-none"
        value={value}
        onChange={onChange}
        required
      />
    </div>
  );
};

export default InputField;
