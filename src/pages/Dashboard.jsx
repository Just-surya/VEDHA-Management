import { useEffect, useState } from "react";

import api from "../services/api";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {

  const [students, setStudents] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [courses, setCourses] = useState([]);

  // Fetch Dashboard Data
  const fetchDashboardData = async () => {

    try {

      const studentsResponse =
        await api.get("/students");

      const teachersResponse =
        await api.get("/teachers");

      const coursesResponse =
        await api.get("/courses");

      setStudents(studentsResponse.data);

      setTeachers(teachersResponse.data);

      setCourses(coursesResponse.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchDashboardData();

  }, []);

  // Statistics
  const totalStudents = students.length;

  const totalTeachers = teachers.length;

  const totalCourses = courses.length;

  const activeStudents =
    students.filter(
      (student) =>
        student.status === "Active"
    ).length;

  const blockedStudents =
    students.filter(
      (student) =>
        student.status === "Blocked"
    ).length;

  // Chart Data
  const chartData = [
    {
      name: "Students",
      total: totalStudents,
    },

    {
      name: "Teachers",
      total: totalTeachers,
    },

    {
      name: "Courses",
      total: totalCourses,
    },
  ];

  return (
    <div>

      {/* Heading */}
      <div className="mb-8">

        <h1 className="text-3xl md:text-4xl font-bold dark:text-white">
          Dashboard
        </h1>

        <p className="text-gray-500 dark:text-gray-300 mt-2 text-sm md:text-base">
          Welcome to VEDA Student Management System
        </p>

      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">

        {/* Students */}
        <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-xl shadow hover:scale-105 transition-all duration-300">

          <h2 className="text-gray-500 dark:text-gray-300 text-lg">
            Total Students
          </h2>

          <h1 className="text-4xl font-bold mt-4 text-blue-600">
            {totalStudents}
          </h1>

        </div>

        {/* Teachers */}
        <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-xl shadow hover:scale-105 transition-all duration-300">

          <h2 className="text-gray-500 dark:text-gray-300 text-lg">
            Total Teachers
          </h2>

          <h1 className="text-4xl font-bold mt-4 text-green-600">
            {totalTeachers}
          </h1>

        </div>

        {/* Courses */}
        <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-xl shadow hover:scale-105 transition-all duration-300">

          <h2 className="text-gray-500 dark:text-gray-300 text-lg">
            Total Courses
          </h2>

          <h1 className="text-4xl font-bold mt-4 text-purple-600">
            {totalCourses}
          </h1>

        </div>

        {/* Active */}
        <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-xl shadow hover:scale-105 transition-all duration-300">

          <h2 className="text-gray-500 dark:text-gray-300 text-lg">
            Active Students
          </h2>

          <h1 className="text-4xl font-bold mt-4 text-green-500">
            {activeStudents}
          </h1>

        </div>

        {/* Blocked */}
        <div className="bg-white dark:bg-gray-900 dark:text-white p-6 rounded-xl shadow hover:scale-105 transition-all duration-300">

          <h2 className="text-gray-500 dark:text-gray-300 text-lg">
            Blocked Students
          </h2>

          <h1 className="text-4xl font-bold mt-4 text-red-500">
            {blockedStudents}
          </h1>

        </div>

      </div>

      {/* Chart */}
      <div className="bg-white dark:bg-gray-900 p-4 md:p-6 rounded-xl shadow mt-10">

        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          System Analytics
        </h2>

        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <BarChart data={chartData}>

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip />

            <Bar
              dataKey="total"
              fill="#3B82F6"
              radius={[10, 10, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* Recent Students */}
      <div className="bg-white dark:bg-gray-900 mt-10 rounded-xl shadow p-4 md:p-6">

        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          Recent Students
        </h2>

        {/* Responsive Table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[600px]">

            <thead className="bg-gray-100 dark:bg-gray-800 dark:text-white">

              <tr>

                <th className="p-3 text-left">
                  Name
                </th>

                <th className="p-3 text-left">
                  Email
                </th>

                <th className="p-3 text-left">
                  Course
                </th>

                <th className="p-3 text-left">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {students.slice(0, 5).map((student) => (

                <tr
                  key={student.id}
                  className="border-t dark:border-gray-700 dark:text-white"
                >

                  <td className="p-3">
                    {student.name}
                  </td>

                  <td className="p-3">
                    {student.email}
                  </td>

                  <td className="p-3">
                    {student.course}
                  </td>

                  <td className="p-3">
                    {student.status}
                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>

    </div>
  );
};

export default Dashboard;