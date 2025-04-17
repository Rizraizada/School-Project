import React, { useState, useContext } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Layout, Book, Users, Users as UsersIcon, Calendar, LogOut } from 'lucide-react'; // Added LogOut icon
import { UserContext } from '@/context/UserContext'; // Import the UserContext

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, logout } = useContext(UserContext); // Access user and logout function from context
  const pathname = usePathname();
  const [openMenus, setOpenMenus] = useState({}); // Track the state of each dropdown

  const allRoutes = [
    {
      icon: <Home className="w-5 h-5" />,
      label: "Dashboard",
      route: "/admin/headmaster",

    },
    {
      icon: <Layout className="w-5 h-5" />,
      label: "Website Management",
      route: "/admin/website-management",
      children: [
        { label: "Slider Management", route: "/admin/add-slider" },
        { label: "Awards Gallery", route: "/admin/award" },
        { label: "Photo Gallery", route: "/admin/gallery" },
      ],
    },
    {
      icon: <Book className="w-5 h-5" />,
      label: "Academic Management",
      route: "/admin/academic-management",
      children: [
        { label: "Class Management", route: "/admin/class" },
        { label: "Section Management", route: "/admin/section" },
        { label: "Teacher Assignment", route: "/admin/teacher-sections" },
      ],
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: "Teacher Management",
      route: "/admin/teacher-management",
      children: [
        { label: "Add New Teacher", route: "/admin/teacher/add-teacher" },
        { label: "View Teachers", route: "/admin/teacher/teacher-list" },
      ],
    },
    {
      icon: <UsersIcon className="w-5 h-5" />,
      label: "Student Management",
      route: "/admin/student-management",
      children: [
        { label: "Add New Student", route: "/admin/student/add-student" },
        { label: "View Students", route: "/admin/student/student-list" },
        { label: "Excel Entry", route: "/admin/student/Excel-Entry" },

      ],
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: "Attendance Management",
      route: "/admin/attendance-management",
      children: [
        { label: "Take Attendance", route: "/admin/attendance/attendance" },
        {
          label: "Quick Attendance",
          route: "/admin/attendance/quickattendence"
        },
      ],
    },
    {
      icon: <Calendar className="w-5 h-5" />,
      label: "Notice Management",
      route: "/admin/notice-management",
      children: [
        { label: "Add Notice", route: "/admin/notice/notice" },
      ],
    },
    {
      icon: <Users className="w-5 h-5" />,
      label: "Committee",
      route: "/admin/committee",
      children: [
        { label: "Add Committee", route: "/admin/committee/add-committee" },
        { label: "View Committees", route: "/admin/committee/committee-list" },
      ],
    }
  ];

  // Filter routes based on user role
  const filteredRoutes = allRoutes.filter(route => {
    if (!user) return false; // If no user data is available, return false
    if (user.role === 'headmaster') {
      return true; // Show all routes for the headmaster
    }
    if (user.role === 'teacher') {
      // Show only attendance-related routes for teacher
      return route.label === "Attendance Management";
    }
    return false; // Return false for any other roles or unauthenticated users
  });

  // Toggle menu open/close
  const toggleSubmenu = (route) => {
    setOpenMenus((prev) => ({
      ...prev,
      [route]: !prev[route], // Toggle the specific menu
    }));
  };

  return (
    <aside
      className={`fixed left-0 top-0 z-40 h-full transition-transform duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      style={{ background: "linear-gradient(to bottom, #1a202c, #2d3748)" }}
    >
      <div className="w-64 h-full flex flex-col">
        {/* Sidebar Header */}
        <div className="flex items-center justify-between px-4 py-6 border-b border-gray-700/50">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-xl bg-indigo-500 flex items-center justify-center shadow-lg">
              <span className="text-xl font-bold"></span>
            </div>
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 px-3 py-4 overflow-y-auto">
          {filteredRoutes.map((item, index) => (
            <div key={index}>
              {item.children ? (
                <div>
                  <button
                    onClick={() => toggleSubmenu(item.route)}
                    className={`w-full flex items-center justify-between px-4 py-2.5 text-sm font-medium rounded-lg
                      ${openMenus[item.route]
                        ? "bg-indigo-600 text-white shadow-lg"
                        : "text-gray-300 hover:bg-gray-700/50 hover:text-white"
                      }`}
                  >
                    <div className="flex items-center min-w-0">
                      <span className="flex-shrink-0 w-5 h-5">{item.icon}</span>
                      <span className="ml-3 truncate">{item.label}</span>
                    </div>
                    <svg
                      className={`w-4 h-4 ml-2 transition-transform duration-200 
                        ${openMenus[item.route] ? "rotate-180" : "rotate-0"}`}
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M19 9l-7 7-7-7"
                      />
                    </svg>
                  </button>
                  {openMenus[item.route] && (
                    <div className="mt-1 space-y-1 pl-6">
                      {item.children.map((child, childIdx) => (
                        <Link
                          key={childIdx}
                          href={child.route}
                          className={`block pl-4 pr-4 py-2 text-sm rounded-lg transition-colors duration-200
                            ${pathname === child.route
                              ? "bg-gray-700/50 text-white font-medium"
                              : "text-gray-400 hover:bg-gray-700/30 hover:text-white"
                            }`}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  href={item.route}
                  className={`flex items-center px-4 py-2.5 text-sm font-medium rounded-lg
                    ${pathname === item.route
                      ? "bg-indigo-600 text-white shadow-lg"
                      : "text-gray-300 hover:bg-gray-700/50 hover:text-white"
                    }`}
                >
                  <span className="flex-shrink-0 w-5 h-5">{item.icon}</span>
                  <span className="ml-3">{item.label}</span>
                </Link>
              )}
            </div>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="px-4 py-3 mt-4">
          <button
            onClick={logout} // Trigger logout function from context
            className="w-full flex items-center justify-start px-4 py-2.5 text-sm font-medium text-red-500 hover:bg-gray-700/50 rounded-lg"
          >
            <LogOut className="w-5 h-5 mr-3" /> {/* Logout Icon */}
            Logout
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
