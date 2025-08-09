import React, { useState, useEffect, use } from "react";
import { useGetStudentsQuery } from "../features/student.slice.jsx";
import { useSelector } from "react-redux";

const Read = () => {
    const searchTerm = useSelector((state) => state.app.searchterm);
const { data: students, isLoading, isError, error, isSuccess  } = useGetStudentsQuery(searchTerm);
  
  return (
    <>
   {isError && (
  <h1 className="text-black text-center text-2xl mt-4">
    {error?.message || error?.status || JSON.stringify(error)}
  </h1>
)}
        {isLoading && <h1 className="text-blue-500 text-center mt-4">Loading...</h1>}
        {isSuccess && <h1 className="text-green-500 text-center mt-4">Data fetched successfully!</h1>}
         
      {isSuccess && students?.map((user) => (
        <div
          key={user.id}
          className="mt-8 w-full max-w-3xl mx-auto bg-red-200 p-6 rounded shadow"
        >
          <div className="mb-4 relative flex justify-center items-center">
            <h1 className="text-xl font-semibold">{user.fullname}</h1>

            <div className="absolute right-0">
              <button
                className="mr-2 rounded bg-black text-white px-2 "
               
              >
                Edit
              </button>
              <button
                className=" rounded bg-black text-white px-2 "
              >
                Delete
              </button>
            </div>
          </div>

          <div className="flex flex-col space-y-2">
            <h2 className="text-lg">Email: {user.email} </h2>
        
          </div>
        </div>
      ))}
{/* 
      {isModel && (
        <div className="fixed inset-0 flex justify-center items-center bg-opacity-50 z-10 ">
          <form
            onSubmit={handlePostSubmit}
            className="bg-gray-300 rounded border  w-100 h-80 flex flex-col items-center gap-4"
          >
            <div className="mt-8">
              <label className="mr-2">Name:</label>
              <input
                className="text-black rounded border border-gray-500 px-2"
                type="text"
                name="name"
                value={formData.name}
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

            <div>
              <label className="mr-2">Gender:</label>
              <label className="mr-2">
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={formData.gender === "Male"}
                  onChange={handleChange}
                />{" "}
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={formData.gender === "Female"}
                  onChange={handleChange}
                />{" "}
                Female
              </label>
            </div>

            <div>
              <label className="mr-2">Age:</label>
              <input
                className="text-black rounded border border-gray-500 px-2"
                type="number"
                name="age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            <button
              onClick={() => setISModal(false)}
              className="mt-2 px-4 py-1 bg-blue-500 text-white rounded"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="mt-2 px-4 py-1 bg-blue-500 text-white rounded"
            >
              Submit
            </button>
          </form>
        </div>
      )} */}
    </>
  );
};

export default Read;
