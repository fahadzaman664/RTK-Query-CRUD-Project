import { useState } from "react";

import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useCreateStudentMutation, useGetStudentsQuery } from "../features/student.slice";
const CreateStudent = () => {
  const navigate = useNavigate();
  //const {refetch} = useGetStudentsQuery();
  // i am using tags instead of refetch, so i can remove refetch
  const [createStudent] =
    useCreateStudentMutation();
  const [formData, setFormData] = useState({
    id: "",
    fullname: "",
    email: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePostSubmit = async(e) => {
    e.preventDefault();
    try {
    await createStudent(formData).unwrap(); // waits for API success
    // refetch (); // refetches the student list like when db update then we invalidate store to fetch latest data so RTK gives us refetch, so in Read component the latest data will be shown
    toast.success("User created successfully!");
    setFormData({ id: "", fullname: "", email: "" });
    navigate("/");
  } catch (err) {
    toast.error("Failed to add student");
  }

  };

  return (
    <>
      <div className="mt-4">
        <form
          onSubmit={handlePostSubmit}
          className="flex flex-col items-center gap-4"
        >
          <div>
            <label className="mr-2">Full Name:</label>
            <input
              className="text-black rounded border border-gray-500 px-2"
              type="text"
              name="fullname"
              value={formData.fullname}
              onChange={handleChange}
            />
          </div>

          <div>
            <label className="mr-2">Email:</label>
            <input
              className="text-black rounded border border-gray-500 px-2"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          <button
            type="submit"
            className="mt-2 px-4 py-1 bg-blue-500 text-white rounded hover:cursor-pointer"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
};

export default CreateStudent;
