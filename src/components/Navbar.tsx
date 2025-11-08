import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Home, Users, CalendarDays, Phone, UserRound } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full bg-gradient-to-r from-indigo-50 via-white to-indigo-100 border-b border-gray-200 shadow-sm dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-10 py-3">
        {/* 🌿 Logo */}
        <div className="flex items-center gap-6">
          <Link
            to="/"
            className="text-2xl font-extrabold tracking-tight text-indigo-700 dark:text-indigo-300"
          >
            HR<span className="text-gray-900 dark:text-white">Agent</span>
          </Link>

          {/* 🔍 Search Bar */}
          <div className="relative hidden md:block w-72">
            <Input
              type="text"
              placeholder="Search employees, departments..."
              className="pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:outline-none shadow-sm text-sm"
            />
            <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
          </div>
        </div>

        {/* 🧭 Navigation Links */}
        <div className="flex items-center space-x-10">
          <Link
            to="/"
            className="flex items-center gap-1 text-gray-700 hover:text-indigo-700 dark:text-gray-300 dark:hover:text-indigo-300 font-medium transition"
          >
            <Home className="w-4 h-4" /> Home
          </Link>

          <Link
            to="/employees"
            className="flex items-center gap-1 text-gray-700 hover:text-indigo-700 dark:text-gray-300 dark:hover:text-indigo-300 font-medium transition"
          >
            <Users className="w-4 h-4" /> Employees
          </Link>

          <Link
            to="/about"
            className="flex items-center gap-1 text-gray-700 hover:text-indigo-700 dark:text-gray-300 dark:hover:text-indigo-300 font-medium transition"
          >
            <CalendarDays className="w-4 h-4" /> About
          </Link>

          <Link
            to="/contact"
            className="flex items-center gap-1 text-gray-700 hover:text-indigo-700 dark:text-gray-300 dark:hover:text-indigo-300 font-medium transition"
          >
            <Phone className="w-4 h-4" /> Contact
          </Link>

          <Link
            to="/LeaveApplication"
            className="flex items-center gap-1 text-gray-700 hover:text-indigo-700 dark:text-gray-300 dark:hover:text-indigo-300 font-medium transition"
          >
            <CalendarDays className="w-4 h-4" /> Leave Application
          </Link>
        </div>

        {/* 👤 Login / Profile Button */}
        <div>
          <Link to="/login">
            <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-5 py-2 rounded-xl shadow-md">
              <UserRound className="w-4 h-4 mr-2" /> Login
            </Button>
          </Link>
        </div>
        {/* 👤 Signup Button */}
<div className="mt-2">
  <Link to="/signup">
    <Button className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded-xl shadow-md">
      <UserRound className="w-4 h-4 mr-2" /> Signup
    </Button>
  </Link>
</div>
      </div>
    </nav>
  );
}