import { useQuery } from "@tanstack/react-query";
import { coursesService } from "../api/courses.service";

export const useCourses = () => {
  return useQuery({
    queryKey: ["courses"],
    queryFn: coursesService.getCourses,
  });
};

export const useCourse = (id: string) => {
  return useQuery({
    queryKey: ["course", id],
    queryFn: () => coursesService.getCourseById(id),
    enabled: !!id,
  });
};
