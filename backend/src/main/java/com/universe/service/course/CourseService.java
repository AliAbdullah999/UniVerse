package com.universe.service.course;

import com.universe.dto.course.CourseDTO;
import com.universe.model.Course;

import java.util.List;
import java.util.Optional;

public interface CourseService {
    Optional<Course> addCourse(CourseDTO dto );
    Optional<Course> updateCourse(CourseDTO dto, Long id);
    List<Course> getCourses();
    Optional<Course> findByCourseName(String courseName);
    Optional<Course> findById(Long id);

    boolean deleteCourse(Long id);
}
