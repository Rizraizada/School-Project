import { Home, Users, Image, Book, UserCheck, Calendar, Award, Layout, FileText, Users as UsersIcon } from 'lucide-react';

export const HeadmasterRoutes = [
  {
    name: "Admin Dashboard",
    menuItems: [
      {
        icon: <Home className="w-5 h-5" />,
        label: "Dashboard",
        route: "/admin/dashboard",
      },
      {
        icon: <Layout className="w-5 h-5" />,
        label: "Website Management",
        route: "",
        children: [
          {
            label: "Slider Management",
            route: "/admin/add-slider",
          },
          {
            label: "Awards Gallery",
            route: "/admin/award",
          },
          {
            label: "News & Updates",
            route: "/admin/news",
          },
          {
            label: "Photo Gallery",
            route: "/admin/gallery",
          },
        ],
      },
      {
        icon: <Book className="w-5 h-5" />,
        label: "Academic Management",
        route: "",
        children: [
          {
            label: "Class Management",
            route: "/admin/class",
          },
          {
            label: "Section Management",
            route: "/admin/section",
          },
          {
            label: "Teacher Assignment",
            route: "/admin/teacher-sections",
          },
        ],
      },
      {
        icon: <Users className="w-5 h-5" />,
        label: "Teacher Management",
        route: "",
        children: [
          {
            label: "Add New Teacher",
            route: "/admin/teacher/add-teacher"
          },
          {
            label: "View Teachers",
            route: "/admin/teacher/teacher-list"
          },
        ],
      },
      {
        icon: <UsersIcon className="w-5 h-5" />,
        label: "Student Management",
        route: "",
        children: [
          {
            label: "Add New Student",
            route: "/admin/student/add-student"
          },
          {
            label: "Excel Entry",
            route: "/admin/student/Excel-Entry"
          },
          {
            label: "View Students",
            route: "/admin/student/student-list"
          },
        ],
      },
      {
        icon: <Calendar className="w-5 h-5" />,
        label: "Attendance Management",
        route: "",
        children: [
          {
            label: "Take Attendance",
            route: "/admin/attendance/attendance"
          },
          {
            label: "Quick Attendance",
            route: "/admin/attendance/quickattendence"
          },
          {
            label: "Attendance Reports",
            route: "/admin/attendance/report"
          },
        ],
      },
      {
        icon: <Calendar className="w-5 h-5" />,
        label: "Notice Management",
        route: "",
        children: [
          {
            label: "Add Notice",
            route: "/admin/notice/notice"
          },
        ],
      },
      {
        icon: <Users className="w-5 h-5" />,
        label: "Committee",
        route: "",
        children: [
          {
            label: "Add Committee",
            route: "/admin/committee/add-committee"
          },
          {
            label: "View Committees",
            route: "/admin/committee/committee-list"
          },
        ],
      },
    ],
  },
];
