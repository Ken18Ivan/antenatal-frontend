import { Link } from "react-router-dom";
import { PlusSquare, Activity } from "lucide-react"; // Icons

const Navbar = () => {
  return (
    <div className="navbar bg-base-100 shadow-lg px-4 sm:px-10 sticky top-0 z-50 backdrop-blur-lg bg-opacity-80 border-b border-base-300">
      
      {/* Logo Section */}
      <div className="flex-1">
        <Link to="/" className="btn btn-ghost text-2xl gap-2 normal-case font-bold text-primary">
          <Activity className="w-8 h-8" /> {/* Medical Icon for your Thesis */}
          <span className="hidden sm:inline">TeleHealth System</span>
          <span className="sm:hidden">TeleHealth</span>
        </Link>
      </div>

      {/* Buttons Section */}
      <div className="flex-none gap-4">
        <Link to="/create" className="btn btn-primary btn-sm sm:btn-md gap-2">
          <PlusSquare className="w-5 h-5" />
          <span className="hidden sm:inline">Add Record</span>
        </Link>
      </div>
    </div>
  );
};

export default Navbar;