import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { BASE_URL } from "../utils/constans";

export const apiSlice = createApi({
    reducerPath: "api",
    baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
    tagTypes: ["Tasks"],
    endpoints: (builder) => ({
        getTasks: builder.query({
            query: () => "tasks",
            providesTags: ["Tasks"],
        }),
        postTasks: builder.mutation({
            query: (body) => ({
                method: "POST",
                url: "/tasks",
                body: body
            }),
            invalidatesTags: ["Tasks"],
        }),
        deleteTasks: builder.mutation({
            query: (id) => ({
                url: `/tasks/${id}`,
                method: "DELETE",
            }),
            invalidatesTags: ["Tasks"],
        }),
        updateTasks: builder.mutation({
            query: ({ id, completed }) => ({
                url: `/tasks/${id}`,
                method: "PUT",
                body: { completed }
            }),
            invalidatesTags: ["Tasks"],
        }),
    }),

})

export const { useGetTasksQuery, usePostTasksMutation, useDeleteTasksMutation, useUpdateTasksMutation } = apiSlice;