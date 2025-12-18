import { Link, NavLink } from "react-router";
import { useAuth } from "../context/AuthContext";
import ThemeSwitcher from "./ThemeSwitcher";
import BottomNav from "./BottomNav";

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <>
      <nav className="bg-(--card-bg-color) shadow-md transition-colors duration-300 sticky top-0 z-40">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-center py-4">
            <Link
              to={isAuthenticated ? "/" : "/"}
              className="text-2xl font-bold text-(--text-color) hover:text-(--primary-color) transition-colors"
            >
              Tasks App
            </Link>

            {/* Desktop Menu */}
            <ul className="hidden md:flex gap-x-6 items-center">
              {isAuthenticated ? (
                <>
                  <li>
                    <span className="text-(--text-color) font-medium">
                      Welcome {user?.name}
                    </span>
                  </li>
                  <li>
                    <NavLink
                      to="/tasks"
                      end
                      className={({ isActive }) =>
                        `text-xl font-medium text-(--text-color) relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-(--text-color) after:transition-all after:duration-300 ${
                          isActive
                            ? "after:w-full"
                            : "after:w-0 hover:after:w-full"
                        }`
                      }
                    >
                      Tasks
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/tasks/new"
                      className={({ isActive }) =>
                        `text-xl font-medium text-(--text-color) relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-(--text-color) after:transition-all after:duration-300 ${
                          isActive
                            ? "after:w-full"
                            : "after:w-0 hover:after:w-full"
                        }`
                      }
                    >
                      Create Task
                    </NavLink>
                  </li>
                  <li>
                    <Link
                      to="/auth/login"
                      onClick={() => logout()}
                      className="text-xl font-medium text-(--text-color) hover:text-red-500 transition-colors"
                    >
                      Logout
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <NavLink
                      to="/auth/login"
                      className={({ isActive }) =>
                        `text-xl font-medium text-(--text-color) relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-(--text-color) after:transition-all after:duration-300 ${
                          isActive
                            ? "after:w-full"
                            : "after:w-0 hover:after:w-full"
                        }`
                      }
                    >
                      Login
                    </NavLink>
                  </li>
                  <li>
                    <NavLink
                      to="/auth/register"
                      className={({ isActive }) =>
                        `text-xl font-medium text-(--text-color) relative after:content-[''] after:absolute after:left-0 after:-bottom-0.5 after:h-0.5 after:bg-(--text-color) after:transition-all after:duration-300 ${
                          isActive
                            ? "after:w-full"
                            : "after:w-0 hover:after:w-full"
                        }`
                      }
                    >
                      Register
                    </NavLink>
                  </li>
                </>
              )}
              <li>
                <ThemeSwitcher />
              </li>
            </ul>

            {/* Mobile Menu */}
            <div className="md:hidden flex items-center">
              <ThemeSwitcher />
            </div>
          </div>
        </div>
      </nav>
      {isAuthenticated && <BottomNav />}
    </>
  );
}

export default Navbar;
