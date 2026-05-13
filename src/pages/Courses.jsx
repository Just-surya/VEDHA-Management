import { useEffect, useState } from "react";

import { toast } from "react-toastify";

import api from "../services/api";

const Courses = () => {

  const [courses, setCourses] =
    useState([]);

  const [courseName, setCourseName] =
    useState("");

  // Fetch Courses
  const fetchCourses = async () => {

    try {

      const response =
        await api.get("/courses");

      setCourses(response.data);

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    fetchCourses();

  }, []);

  // Add Course
  const handleAddCourse = async (e) => {

    e.preventDefault();

    try {

      const newCourse = {
        name: courseName,
      };

      await api.post(
        "/courses",
        newCourse
      );

      toast.success("Course Added");

      fetchCourses();

      setCourseName("");

    } catch (error) {

      console.log(error);
    }
  };

  // Delete Course
  const handleDeleteCourse = async (id) => {

    try {

      await api.delete(
        `/courses/${id}`
      );

      toast.success("Course Deleted");

      fetchCourses();

    } catch (error) {

      console.log(error);
    }
  };

  return (
    <div>

      {/* Heading */}
      <div className="mb-8">

        <h1 className="text-3xl md:text-4xl font-bold dark:text-white">
          Courses Management
        </h1>

        <p className="text-gray-500 dark:text-gray-300 mt-2">
          Manage all available courses
        </p>

      </div>

      {/* Add Course Form */}
      <form
        onSubmit={handleAddCourse}
        className="bg-white dark:bg-gray-900 p-4 md:p-6 rounded-xl shadow mb-8 flex flex-col md:flex-row gap-4"
      >

        <input
          type="text"
          placeholder="Enter Course Name"
          className="border border-gray-300 dark:border-gray-700 dark:bg-gray-800 dark:text-white p-4 rounded-xl w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={courseName}
          onChange={(e) =>
            setCourseName(e.target.value)
          }
          required
        />

        <button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-4 rounded-xl transition-all duration-300"
        >
          Add Course
        </button>

      </form>

      {/* Courses Table */}
      <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-4 md:p-6">

        <h2 className="text-2xl font-bold mb-6 dark:text-white">
          Courses List
        </h2>

        {/* Responsive Table */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[500px]">

            <thead className="bg-gray-100 dark:bg-gray-800 dark:text-white">

              <tr>

                <th className="p-4 text-left">
                  Course Name
                </th>

                <th className="p-4 text-left">
                  Actions
                </th>

              </tr>

            </thead>

            <tbody>

              {courses.map((course) => (

                <tr
                  key={course.id}
                  className="border-t dark:border-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-all duration-300"
                >

                  <td className="p-4">
                    {course.name}
                  </td>

                  <td className="p-4">

                    <button
                      onClick={() =>
                        handleDeleteCourse(
                          course.id
                        )
                      }
                      className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition-all duration-300"
                    >
                      Delete
                    </button>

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

export default Courses;