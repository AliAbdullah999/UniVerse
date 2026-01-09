package com.universe.contoller;

import com.universe.dto.course.CourseDTO;
import com.universe.model.Course;
import com.universe.service.course.CourseServiceImpl;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin(origins="http://localhost:4200") // Tell spring boot to get request from 4200
public class CourseController {

    @Autowired
    private CourseServiceImpl courseService;

    @PostMapping(path="/courses")
    public ResponseEntity<Course> addCourse(@RequestBody CourseDTO courseDto) {
        return courseService.addCourse(courseDto)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.badRequest().build());
    }

    @PutMapping(path="/courses/{id}")
    public ResponseEntity<Course> updateCourse(@RequestBody CourseDTO dto, @PathVariable("id") Long id) {
        return courseService.updateCourse(dto, id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping(path = "/courses/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable("id") Long id) {
        boolean deleted = courseService.deleteCourse(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @GetMapping(path="/courses")
    public Iterable<Course> getCourses() {
        return courseService.getCourses();
    }

    @GetMapping(path="/courses/{id}")
    public Optional<Course> getCourse(@PathVariable("id") Long id) {
        return courseService.findById(id);
    }

}

