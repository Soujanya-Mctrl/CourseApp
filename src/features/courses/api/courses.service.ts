import { api } from "@lib/api";
import { Course } from "../types";

export const coursesService = {
  getCourses: async (): Promise<Course[]> => {
    const { data } = await api.get<Course[]>("/courses");
    return data;
  },

  getCourseById: async (id: string): Promise<Course> => {
    const { data } = await api.get<Course>(`/courses/${id}`);
    return data;
  },
};
