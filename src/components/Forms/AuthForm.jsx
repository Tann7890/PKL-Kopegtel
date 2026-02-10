import { useState } from "react";
import InputField from "../UI/InputField";
import PasswordInput from "../UI/PasswordInput";
import Button from "../UI/Button";
import ErrorMessage from "../UI/ErrorMessage";
import useAuthLogin from "../../hooks/useAuthLogin";
import logo from "../../assets/img/KopegtelMlg_Logo.png";

const AuthForm = () => {
  const { login, error } = useAuthLogin();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    login(username, password);
  };

  return (
    <div className="flex flex-col items-center mt-4">
      <img src={logo} alt="Logo" className="h-20" />
      <h2 className="text-2xl font-bold text-center text-gray-700 font-Poppins">
        Login
      </h2>
      <p className="text-xs text-gray-600 text-center">
        Silakan masuk untuk melanjutkan ke akun Anda
      </p>
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-lg transition-transform  w-full max-w-sm"
      >
        <InputField
          label="Username"
          type="text"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <PasswordInput
          label="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button
          type="submit"
          className={
            "w-full rounded-xl text-white bg-[#736953] hover:bg-[#5d5342]"
          }
        >
          Login
        </Button>
      </form>
      <ErrorMessage message={error} />
    </div>
  );
};

export default AuthForm;
