import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="flex flex-col items-center justify-center h-[calc(100vh-10rem)]">
      <h1 className="text-4xl font-bold mb-4">404 - Not Found</h1>
      <p className="text-xl mb-8">The page you are looking for does not exist.</p>
      <Link to="/" className="text-indigo-400 hover:text-indigo-500 text-lg">
        Go back to Home
      </Link>
    </div>
  );
}

export default NotFoundPage;