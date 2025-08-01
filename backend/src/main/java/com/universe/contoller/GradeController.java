package com.universe.contoller;

import com.universe.dto.grade.GradeDto;
import com.universe.model.Course;
import com.universe.model.Grade;
import com.universe.model.Semester;
import com.universe.model.Student;
import com.universe.repository.CourseRepository;
import com.universe.repository.GradeRepository;
import com.universe.repository.SemesterRepository;
import com.universe.repository.StudentRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.*;
import java.util.stream.Collectors;

@RestController
@CrossOrigin(origins = "http://localhost:4200") // Tell spring boot to get request from 4200
@Slf4j                       // Lombok – adds a static `log`
public class GradeController {

    @Autowired
    private GradeRepository gradeRepository;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private SemesterRepository semesterRepository;

    @PostMapping(path = "/grades")
    public ResponseEntity<String> addGrades(@RequestBody GradeDto gradeDto,  HttpServletRequest request) {
        System.out.println("🎯 Received grades DTO: " + gradeDto);
        log.info("▶︎ POST /grades called");
        log.info("Headers  : {}", Collections.list(request.getHeaderNames())
                .stream()
                .collect(Collectors.toMap(h -> h,
                        request::getHeader)));
        log.info("Body DTO : {}", gradeDto);        // relies on GradeDto.toString()
        Course course = courseRepository.findById(gradeDto.getCourseId()).orElseThrow();
        Semester semester = semesterRepository.findById(gradeDto.getSemesterId()).orElseThrow();
        List<Grade> grades = new ArrayList<>();
        List<String> notFoundStudentIds = new ArrayList<>();
        for (Map.Entry<String, Double> entry : gradeDto.getGrades().entrySet()) {
            Optional<Student> studentOptional = studentRepository.findById(entry.getKey());
            if (studentOptional.isPresent()) {
                Grade grade = new Grade(studentOptional.get(), course, semester, entry.getValue());
                grades.add(grade);
            } else {
                notFoundStudentIds.add(entry.getKey());
            }
        }

        gradeRepository.saveAll(grades);
        if (notFoundStudentIds.isEmpty()) {
            return ResponseEntity.ok("all grades added");
        } else {
            return ResponseEntity.ok("Following studentIds were not found:"
                    + notFoundStudentIds.stream().collect(Collectors.joining(",")));
        }
    }

    @PutMapping(path = "/grades/{id}")
    public ResponseEntity<Void> updateGrade(@RequestBody Grade grade, @PathVariable("id") Long id) {
        Optional<Grade> retrieved = gradeRepository.findById(id);
        if (retrieved.isPresent())
            gradeRepository.save(grade);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping(path = "/grades/{id}")
    @ResponseStatus(HttpStatus.OK)
    public void deleteGrade(@PathVariable("id") Long id) {
        gradeRepository.deleteById(id);
    }

    @GetMapping(path = "/grades")
    public Iterable<Grade> getGrades() {
        return gradeRepository.findAll();
    }

    @GetMapping(path = "/grades/{id}")
    public Optional<Grade> getGrade(@PathVariable("id") Long id) {
        return gradeRepository.findById(id);
    }

}

