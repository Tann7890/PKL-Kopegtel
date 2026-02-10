const ErrorMessage = ({ message }) => {
  if (!message) return null;
  return (
    <p className="text-center text-sm text-red-500">{message}</p>
  );
};
export default ErrorMessage;
