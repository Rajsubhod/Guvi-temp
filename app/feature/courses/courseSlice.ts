import { createSlice } from "@reduxjs/toolkit";

import type { Course, Instructor, CourseLevel } from "~/data/courses";

export const initialState: Course = {
  id: "",
  slug: "",
  title: "",
  description: "",
  instructor: {
    name: "",
    bio: "",
  },
  duration: "",
  level: "Beginner",
  price: "",
  image: "",
  syllabus: [],
};

export const courseSlice = createSlice({
  name: "counter",
  initialState: {
    courses: [initialState]
  },
  reducers: {
    
  },
});

export const {} = courseSlice.actions;

export default courseSlice.reducer;
