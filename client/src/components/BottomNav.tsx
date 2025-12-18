import { NavLink } from "react-router";
import { ListIcon } from "./icons/ListIcon";
import { PlusIcon } from "./icons/PlusIcon";

function BottomNav() {
  const navItems = [
    { to: "/tasks", icon: <ListIcon />, label: "Tasks" },
    { to: "/tasks/new", icon: <PlusIcon />, label: "Create" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full bg-[var(--card-bg-color)]/90 backdrop-blur-md border-t border-[var(--border-color)] md:hidden z-50 transition-colors duration-300">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end
            className={({ isActive }) =>
              `flex flex-col items-center justify-center w-full h-full text-xs font-medium transition-colors ${
                isActive
                  ? "text-[var(--primary-color)]"
                  : "text-[var(--text-color)] hover:text-[var(--primary-color)]"
              }`
            }
          >
            {item.icon}
            <span className="mt-1">{item.label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  );
}

export default BottomNav;
