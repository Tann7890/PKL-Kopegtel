const AuthLayout = ({ children }) => {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-50 ">
      <div className="w-full max-w-100 py-8 bg-white rounded-2xl shadow-lg transition-transform transform scale-95 hover:scale-100 duration-300 ease-in-out">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
