import { useEffect, useState } from "react";
import api from "../services/api";

const Teachers = () => {

  const [teachers, setTeachers] = useState([]);

  // Search
  const [search, setSearch] = useState("");

  // Edit Teacher
  const [editingTeacher, setEditingTeacher] =
    useState(null);

  // Pagination
  const [currentPage, setCurrentPage] =
    useState(1);

  const teachersPerPage = 5;

  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [password, setPassword] = useState("");

  // Fetch Teachers
  const fetchTeachers = async () => {

    try {

      const response =
        await api.get("/teachers");

      setTeachers(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTeachers();
  }, []);

  // Add / Update Teacher
  const handleAddTeacher = async (e) => {

    e.preventDefault();

    try {

      const teacherData = {
        name,
        email,
        subject,
        password,
        role: "Teacher",
      };

      // Update Teacher
      if (editingTeacher) {

        await api.put(
          `/teachers/${editingTeacher.id}`,
          teacherData
        );

        // Update Login Credentials
        const usersResponse =
          await api.get("/users");

        const teacherUser =
          usersResponse.data.find(
            (user) =>
              user.email ===
              editingTeacher.email
          );

        if (teacherUser) {

          await api.put(
            `/users/${teacherUser.id}`,
            {
              ...teacherUser,
              email,
              password,
            }
          );
        }

        setEditingTeacher(null);

      } else {

        // Add Teacher
        await api.post(
          "/teachers",
          teacherData
        );

        // Add Login Access
        await api.post("/users", {
          email,
          password,
          role: "Teacher",
          status: "Active",
        });
      }

      fetchTeachers();

      // Clear Form
      setName("");
      setEmail("");
      setSubject("");
      setPassword("");

    } catch (error) {
      console.log(error);
    }
  };

  // Delete Teacher
  const handleDelete = async (teacher) => {

    try {

      // Delete from teachers
      await api.delete(
        `/teachers/${teacher.id}`
      );

      // Delete from users
      const usersResponse =
        await api.get("/users");

      const teacherUser =
        usersResponse.data.find(
          (user) =>
            user.email === teacher.email
        );

      if (teacherUser) {

        await api.delete(
          `/users/${teacherUser.id}`
        );
      }

      fetchTeachers();

    } catch (error) {
      console.log(error);
    }
  };

  // Edit Teacher
  const handleEdit = (teacher) => {

    setEditingTeacher(teacher);

    setName(teacher.name);
    setEmail(teacher.email);
    setSubject(teacher.subject);
    setPassword(teacher.password);
  };

  // Search Logic
  const filteredTeachers =
    teachers.filter((teacher) =>
      teacher.name
        .toLowerCase()
        .includes(search.toLowerCase())
    );

  // Pagination Logic
  const indexOfLastTeacher =
    currentPage * teachersPerPage;

  const indexOfFirstTeacher =
    indexOfLastTeacher - teachersPerPage;

  const currentTeachers =
    filteredTeachers.slice(
      indexOfFirstTeacher,
      indexOfLastTeacher
    );

  const totalPages = Math.ceil(
    filteredTeachers.length /
      teachersPerPage
  );

  return (
    <div>

      {/* Heading */}
      <h1 className="text-3xl font-bold mb-6">
        Teachers Management
      </h1>

      {/* Form */}
      <form
        onSubmit={handleAddTeacher}
        className="bg-white p-6 rounded-xl shadow mb-6"
      >

        <div className="grid grid-cols-2 gap-4">

          {/* Name */}
          <input
            type="text"
            placeholder="Teacher Name"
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
            placeholder="Teacher Email"
            className="border p-3 rounded"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
            required
          />

          {/* Subject */}
          <input
            type="text"
            placeholder="Subject"
            className="border p-3 rounded"
            value={subject}
            onChange={(e) =>
              setSubject(e.target.value)
            }
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="border p-3 rounded"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            required
          />

        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="mt-4 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded"
        >
          {editingTeacher
            ? "Update Teacher"
            : "Add Teacher"}
        </button>

      </form>

      {/* Search */}
      <div className="mb-6">

        <input
          type="text"
          placeholder="Search Teacher"
          className="border p-3 rounded w-full"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* Teachers Table */}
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
                Subject
              </th>

              <th className="p-3 text-left">
                Actions
              </th>

            </tr>

          </thead>

          <tbody>

            {currentTeachers.map((teacher) => (

              <tr
                key={teacher.id}
                className="border-t"
              >

                <td className="p-3">
                  {teacher.name}
                </td>

                <td className="p-3">
                  {teacher.email}
                </td>

                <td className="p-3">
                  {teacher.subject}
                </td>

                <td className="p-3 flex gap-3">

                  {/* Edit */}
                  <button
                    onClick={() =>
                      handleEdit(teacher)
                    }
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Edit
                  </button>

                  {/* Delete */}
                  <button
                    onClick={() =>
                      handleDelete(
                        teacher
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

export default Teachers;