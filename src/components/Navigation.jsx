import { NavLink } from "react-router-dom";
import { FiHome, FiStar, FiUser } from "react-icons/fi";

export default function Navigation() {
  const linkBase = "flex flex-col items-center text-xs";
  const active = "text-amber-300";
  const inactive = "text-neutral-400";

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:flex w-20 bg-neutral-900/80 border-r border-neutral-800 flex-col items-center py-6 gap-8">
        <NavLink to="/" className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}>
          <FiHome size={26} />
          <span className="text-[11px] mt-1">Home</span>
        </NavLink>

        <NavLink to="/rewards" className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}>
          <FiStar size={26} />
          <span className="text-[11px] mt-1">Rewards</span>
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}>
          <FiUser size={26} />
          <span className="text-[11px] mt-1">Profile</span>
        </NavLink>
      </aside>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-neutral-900/95 border-t border-neutral-800 flex justify-around items-center backdrop-blur-md">
        <NavLink to="/" className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}>
          <FiHome size={20} />
          <span>Home</span>
        </NavLink>

        <NavLink to="/rewards" className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}>
          <FiStar size={20} />
          <span>Rewards</span>
        </NavLink>

        <NavLink to="/profile" className={({ isActive }) => `${linkBase} ${isActive ? active : inactive}`}>
          <FiUser size={20} />
          <span>Profile</span>
        </NavLink>
      </nav>
    </>
  );
}
