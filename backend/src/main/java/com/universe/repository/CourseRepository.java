package com.universe.repository;

import com.universe.model.Course;
import org.springframework.data.repository.CrudRepository;

public interface CourseRepository extends CrudRepository<Course, Long> {

    Course findByCourseName(String courseName);
}
