import { useEffect, useState } from "react";
import api from "../services/api";

const Students = () => {

  const [students, setStudents] = useState([]);
  const [courses, setCourses] = useState([]);

  // Search + Filter
  const [search, setSearch] = useState("");
  const [filterCourse, setFilterCourse] = useState("");

  // Edit Student
  const [editingStudent, setEditingStudent] =
    useState(null);

  // Pagination
  const [currentPage, setCurrentPage] =
    useState(1);

  const studentsPerPage = 5;

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [gender, setGender] = useState("");
  const [course, setCourse] = useState("");

  // Fetch Students
  const fetchStudents = async () => {

    try {

      const response =
        await api.get("/students");

      setStudents(response.data);

    } catch (error) {
      console.log(error);
    }
  };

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

    fetchStudents();

    fetchCourses();

  }, []);

  // Add / Update Student
  const handleAddStudent = async (e) => {

    e.preventDefault();

    try {

      const studentData = {
        name,
        email,
        phone,
        gender,
        course,
      };

      // Update Student
      if (editingStudent) {

        await api.put(
          `/students/${editingStudent.id}`,
          studentData
        );

        setEditingStudent(null);

      } else {

        // Add Student
        await api.post(
          "/students",
          studentData
        );
      }

      fetchStudents();

      // Clear Form
      setName("");
      setEmail("");
      setPhone("");
      setGender("");
      setCourse("");

    } catch (error) {
      console.log(error);
    }
  };

  // Delete Student
  const handleDelete = async (id) => {

    try {

      await api.delete(`/students/${id}`);

      fetchStudents();

    } catch (error) {
      console.log(error);
    }
  };

  // Edit Student
  const handleEdit = (student) => {

    setEditingStudent(student);

    setName(student.name);
    setEmail(student.email);
    setPhone(student.phone);
    setGender(student.gender);
    setCourse(student.course);
  };

  // Search + Filter
  const filteredStudents =
    students.filter((student) => {

      const matchesSearch =
        student.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCourse =
        filterCourse === ""
          ? true
          : student.course === filterCourse;

      return (
        matchesSearch && matchesCourse
      );
    });

  // Pagination Logic
  const indexOfLastStudent =
    currentPage * studentsPerPage;

  const indexOfFirstStudent =
    indexOfLastStudent - studentsPerPage;

  const currentStudents =
    filteredStudents.slice(
      indexOfFirstStudent,
      indexOfLastStudent
    );

  const totalPages = Math.ceil(
    filteredStudents.length /
      studentsPerPage
  );

  return (
    <div>

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6">
        Students Management
      </h1>

      {/* Form */}
      <form
        onSubmit={handleAddStudent}
        className="bg-white p-6 rounded-xl shadow mb-6"
      >

        <div className="grid grid-cols-2 gap-4">

          {/* Name */}
          <input
            type="text"
            placeholder="Student Name"
            className="border p-3 rounded"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />

          {/* Email */}
          <input
            type="email"
            placeholder="Student Email"
            className="border p-3 rounded"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          {/* Phone */}
          <input
            type="text"
            placeholder="Phone Number"
            className="border p-3 rounded"
            value={phone}
            onChange={(e) =>
              setPhone(e.target.value)
            }
            required
          />

          {/* Gender */}
          <select
            className="border p-3 rounded"
            value={gender}
            onChange={(e) =>
              setGender(e.target.value)
            }
            required
          >

            <option value="">
              Select Gender
            </option>

            <option value="Male">
              Male
            </option>

            <option value="Female">
              Female
            </option>

          </select>

          {/* Course Dropdown */}
          <select
            className="border p-3 rounded"
            value={course}
            onChange={(e) =>
              setCourse(e.target.value)
            }
            required
          >

            <option value="">
              Select Course
            </option>

            {courses.map((course) => (

              <option
                key={course.id}
                value={course.name}
              >
                {course.name}
              </option>

            ))}

          </select>

        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded"
        >
          {editingStudent
            ? "Update Student"
            : "Add Student"}
        </button>

      </form>

      {/* Search + Filter */}
      <div className="flex gap-4 mb-6">

        {/* Search */}
        <input
          type="text"
          placeholder="Search Student"
          className="border p-3 rounded w-full"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {/* Filter */}
        <select
          className="border p-3 rounded"
          value={filterCourse}
          onChange={(e) =>
            setFilterCourse(e.target.value)
          }
        >

          <option value="">
            All Courses
          </option>

          {courses.map((course) => (

            <option
              key={course.id}
              value={course.name}
            >
              {course.name}
            </option>

          ))}

        </select>

      </div>

      {/* Students Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">

        <table className="w-full">

          <thead className="bg-gray-200">

            <tr>

              <th className="p-3 text-left">
                Name
              </th>

              <th className="p-3 text-left">
                Email
              </th>

              <th className="p-3 text-left">
                Phone
              </th>

              <th className="p-3 text-left">
                Gender
              </th>

              <th className="p-3 text-left">
                Course
              </th>

              <th className="p-3 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {currentStudents.map((student) => (

              <tr
                key={student.id}
                className="border-t"
              >

                <td className="p-3">
                  {student.name}
                </td>

                <td className="p-3">
                  {student.email}
                </td>

                <td className="p-3">
                  {student.phone}
                </td>

                <td className="p-3">
                  {student.gender}
                </td>

                <td className="p-3">
                  {student.course}
                </td>

                <td className="p-3 flex gap-3">

                  {/* Edit */}
                  <button
                    onClick={() =>
                      handleEdit(student)
                    }
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() =>
                      handleDelete(
                        student.id
                      )
                    }
                    className="bg-red-600 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      </div>

      {/* Pagination */}
      <div className="flex justify-center mt-6 gap-2">

        {[...Array(totalPages)].map(
          (_, index) => (

            <button
              key={index}
              onClick={() =>
                setCurrentPage(index + 1)
              }
              className={`px-4 py-2 rounded ${
                currentPage === index + 1
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300"
              }`}
            >
              {index + 1}
            </button>

          )
        )}

      </div>

    </div>
  );
};

export default Students;