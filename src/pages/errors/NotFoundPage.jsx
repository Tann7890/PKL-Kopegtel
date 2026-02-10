import { Link } from "react-router-dom";
import Button from "../../components/UI/Button";

const NotFoundPage = () => {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-white text-zinc-700 px-4 text-center">
      <h1 className="text-6xl md:text-8xl font-bold mb-2 animate-bounce">404</h1>
      <h2 className="text-2xl md:text-4xl font-bold mb-3 md:mb-4">Oops! Page Not Found</h2>
      <p className="text-sm md:text-base mb-6 text-gray-600 max-w-md">
        Sorry, the page you are looking for does not exist or has been moved.
      </p>
      <Link to="/">
        <Button className="px-6 py-3 text-white rounded-full font-semibold bg-zinc-700 hover:bg-zinc-600 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-1">
          Back to Home
        </Button>
      </Link>
    </div>
  );
};

export default NotFoundPage;
