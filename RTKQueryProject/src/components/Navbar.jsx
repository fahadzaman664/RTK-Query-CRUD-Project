import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../features/student.slice";

const Navbar = () => {
  const dispatch = useDispatch();
  const searchKeyWord = useSelector((state) => state.app.searchterm);
  const [localSearch, setLocalSearch] = useState(searchKeyWord);

  // Update the local search term when the input changes
  // This will debounce the search term update to avoid too many dispatches
  // this useeffect will run when localSearch changes
  useEffect(() => {
    const handler = setTimeout(() => {
      dispatch(setSearchTerm(localSearch));
    }, 500);

    return () => clearTimeout(handler);
  }, [localSearch, dispatch]);


  return (
    <>
      <div className="flex justify-between px-6 mt-6 bg-zinc-300 py-4 ">
        {/* Logo */}
        <div className="flex justify-start gap-x-12 items-center ">
          <NavLink to={"/"} className="text-4xl text-red-400">
            RTK
          </NavLink>
        </div>

        {/* Links + Search */}
        <div className="flex justify-between gap-x-4">
          <div className="flex items-center">
            <NavLink
              to={"/"}
              className={({ isActive }) =>
                `mr-4 rounded px-4 py-2 text-white transition-colors duration-200
                 ${
                   isActive
                     ? "bg-violet-700 underline"
                     : "bg-zinc-600 hover:bg-zinc-800"
                 }`
              }
            >
              All Posts
            </NavLink>

            <NavLink
              to={"/createstudent"}
              className={({ isActive }) =>
                `rounded px-4 py-2 text-white transition-colors duration-200
                 ${
                   isActive
                     ? "bg-violet-700 underline"
                     : "bg-zinc-600 hover:bg-zinc-800"
                 }`
              }
            >
              Create Student
            </NavLink>
          </div>

          <div>
            <input
              className="bg-white rounded border border-gray-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500 outline-none text-black px-20 leading-10 transition-colors duration-200 ease-in-out"
              type="text"
              value={localSearch}
              placeholder="Search Post"
              onChange={(e) => setLocalSearch(e.target.value)}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
