package com.universe.service.course;

import com.universe.dto.course.CourseDTO;
import com.universe.mapper.CourseMapper;
import com.universe.model.Course;
import com.universe.repository.CourseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CourseServiceImpl implements CourseService{

    @Autowired
    CourseRepository courseRepository;

    @Autowired
    CourseMapper courseMapper;

    @Override
    public Optional<Course> addCourse(CourseDTO dto) {
        Optional<Course> optionalCourse = courseRepository.findByCourseName(dto.getCourseName());
        if (optionalCourse.isEmpty()){
            Course course = courseMapper.toEntity(dto);
            return Optional.of(courseRepository.save(course));
        }
        Course course = optionalCourse.get();
        courseMapper.updateCourseFromDto(dto,course);
        return Optional.of(courseRepository.save(course));
    }

    @Override
    public Optional<Course> updateCourse(CourseDTO dto, Long id) {
        Optional<Course> optionalCourse = courseRepository.findById(id);
        if (optionalCourse.isEmpty())
            return Optional.empty();
        Course course = optionalCourse.get();
        courseMapper.updateCourseFromDto(dto,course);
        return Optional.of(courseRepository.save(course));
    }

    @Override
    public List<Course> getCourses() {
        return courseRepository.findAll();
    }

    @Override
    public Optional<Course> findByCourseName(String courseName) {
        return courseRepository.findByCourseName(courseName);
    }

    @Override
    public Optional<Course> findById(Long id) {
        return courseRepository.findById(id);
    }

    @Override
    public boolean deleteCourse(Long id) {
        Optional<Course> optionalCourse = courseRepository.findById(id);
        if (optionalCourse.isEmpty())
            return false;
        courseRepository.deleteById(id);
        return false;
    }
}
