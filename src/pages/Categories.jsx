import DashboardHeader from "../components/DashboardHeader";
import { NavLink } from "react-router-dom";
import {
  FiCalendar,
  FiCoffee,
  FiBook,
  FiUsers,
  FiTruck,
  FiPrinter,
} from "react-icons/fi";

export default function Categories() {
  const items = [
    { label: "Events", icon: <FiCalendar />, to: "/pay/events" },
    { label: "Cafeteria", icon: <FiCoffee />, to: "/pay/cafe" },
    { label: "Bookstore", icon: <FiBook />, to: "/pay/bookstore" },
    { label: "Clubs", icon: <FiUsers />, to: "/pay/clubs" },
    { label: "Transport", icon: <FiTruck />, to: "/pay/transport" },
    { label: "Printing", icon: <FiPrinter />, to: "/pay/printing" },
  ];

  return (
    <div className="px-2 pb-20">
      <DashboardHeader title="Choose Category" />

      <div className="grid grid-cols-3 gap-4 mt-6">
        {items.map((c, i) => (
          <NavLink
            key={i}
            to={c.to}
            className="flex flex-col items-center bg-neutral-900/60 border border-neutral-800 rounded-xl py-5 hover:border-amber-400 transition"
          >
            <div className="text-amber-300 text-3xl mb-2">{c.icon}</div>
            <p className="text-xs text-neutral-300">{c.label}</p>
          </NavLink>
        ))}
      </div>
    </div>
  );
}
