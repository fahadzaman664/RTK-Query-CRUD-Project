import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { createSlice } from "@reduxjs/toolkit";

export const searchSlice = createSlice({
  name: "search",
  initialState: {
    searchterm: "",
  },

  reducers: {
    setSearchTerm: (state, action) => {
      state.searchterm = action.payload;
    },
  },
});

// This file defines the API slice for managing student data
// It includes endpoints for fetching and creating students, with caching and invalidation features.
export const studentApi = createApi({
  baseQuery: fetchBaseQuery({
    baseUrl: "https://689478cebe3700414e135109.mockapi.io",
  }),
  tagTypes: ["Student"],
  endpoints: (builder) => ({
    getStudents: builder.query({
      query: () => "/crud",
      providesTags: ["Student"],

      // transformResponse lets you modify the response data before cache/store it
      // i am using this for searchterm
      transformResponse: (response, meta, arg) => {
        if (!arg || arg.trim() === "") {
          return response; // no search term, return full list
        }
        // arg here is the searchTerm when we pass when calling useGetStudentsQuery(searchTerm)
        const searchTerm = arg.toLowerCase();
        return response.filter((student) => {
          return (
            student.fullname.toLowerCase().includes(searchTerm) ||
            student.email.toLowerCase().includes(searchTerm)
          );
        });
      },
    }),
    createStudent: builder.mutation({
      query: (student) => ({
        url: "/crud",
        method: "POST",
        body: student,
      }),
      invalidatesTags: ["Student"], // after creating a student, we invalidate the student tag to refetch the latest data
    }),
     deleteStudent: builder.mutation({
      query: (id) => ({
        url: `/crud/${id}`,
        method: "DELETE",
     
      }),
      invalidatesTags: ["Student"], // after creating a student, we invalidate the student tag to refetch the latest data
    }),

    updateStudent: builder.mutation({
      query: ({id, student}) => ({
        url: `/crud/${id}`,
        method: "PUT",
        body: student,
      }),
      invalidatesTags: ["Student"], // after creating a student, we invalidate the student tag to refetch the latest data
    }),
  }),
});

// here between use and Query is the name of the endpoint
// so if the endpoint is getStudents, it will be useGetStudentsQuery
export const { useGetStudentsQuery, useCreateStudentMutation , useDeleteStudentMutation, useUpdateStudentMutation} = studentApi;
export const { setSearchTerm } = searchSlice.actions;
export default searchSlice.reducer;
