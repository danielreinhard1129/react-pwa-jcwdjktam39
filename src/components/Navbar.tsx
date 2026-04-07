import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="flex items-center gap-4 p-4 bg-gray-100">
      <Link to="/" className="text-gray-800 hover:text-blue-600">
        Home
      </Link>
      <Link to="/about" className="text-gray-800 hover:text-blue-600">
        About
      </Link>
      <Link to="/todos" className="text-gray-800 hover:text-blue-600">
        Todos
      </Link>
    </nav>
  );
};

export default Navbar;
