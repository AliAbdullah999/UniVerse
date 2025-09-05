package com.universe.contoller;

import com.universe.dto.grade.AddGradeDTO;
import com.universe.dto.grade.GradeSubmissionResultDTO;
import com.universe.dto.grade.GradeViewDTO;
import com.universe.dto.grade.AddGradesDTO;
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

import javax.persistence.EntityNotFoundException;
import javax.servlet.http.HttpServletRequest;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
@Slf4j                       // Lombok adds a static `log`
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
    public ResponseEntity<GradeSubmissionResultDTO> addGrades(@RequestBody AddGradesDTO addGradesDto, HttpServletRequest request) {
        // Get Course that this grades related to
        Course course = courseRepository.findById(addGradesDto.getCourseId())
                .orElseThrow(() -> new EntityNotFoundException("Course not found"));

        // Get Semester that this grades related to
        Semester semester = semesterRepository.findById(addGradesDto.getSemesterId())
                .orElseThrow(() -> new EntityNotFoundException("Semester not found"));

        // grades to save in DB
        List<Grade> grades = new ArrayList<>();

        // list for students don't have IDs in System
        List<String> notFoundStudentIds = new ArrayList<>();

        // Iterating grades map <ST_ID,grade> sent from frontend
        for (Map.Entry<String, Double> entry : addGradesDto.getGrades().entrySet()) {
            studentRepository.findById(entry.getKey())
                    .ifPresentOrElse(s -> {
                        grades.add(new Grade(s,course,semester,entry.getValue()));
                    }, () -> notFoundStudentIds.add(entry.getKey()));
        }

        gradeRepository.saveAll(grades);

        // grades that added successfully, and we want to send back in Response Entity
        List<GradeViewDTO> gradeViewDTOS = grades.stream()
                .map(g -> new GradeViewDTO(
                        g.getId(),
                        g.getStudent().getStID(),
                        g.getCourse().getCourseName(),
                        g.getSemester().getSemesterName(),
                        g.getGrade()
                ))
                .toList();

        String status = notFoundStudentIds.isEmpty()
                ? "success"
                : gradeViewDTOS.isEmpty() ? "failure" : "partial success";

        return ResponseEntity.ok(new GradeSubmissionResultDTO(status, gradeViewDTOS, notFoundStudentIds));
    }

    @PutMapping(path = "/grades/{id}")
    public ResponseEntity<GradeViewDTO> updateGrade(@RequestBody AddGradeDTO dto, @PathVariable("id") Long id) {
        Optional<Grade> optionalGrade = gradeRepository.findById(id);
        if (optionalGrade.isEmpty())
            return ResponseEntity.noContent().build();
        Grade gradeToUpdate = optionalGrade.get();
        // update values
        // Get Course that this grades related to
        Course course = courseRepository.findById(dto.getCourseId())
                .orElseThrow(() -> new EntityNotFoundException("Course not found"));

        // Get Semester that this grades related to
        Semester semester = semesterRepository.findById(dto.getSemesterId())
                .orElseThrow(() -> new EntityNotFoundException("Semester not found"));

        // Get Student that this grades related to
        Student student = studentRepository.findById(dto.getGradeEntry().stId())
                .orElseThrow(() -> new EntityNotFoundException("Student not found"));

        gradeToUpdate.setGrade(dto.getGradeEntry().grade());
        gradeToUpdate.setStudent(student);
        gradeToUpdate.setCourse(course);
        gradeToUpdate.setSemester(semester);

        gradeRepository.save(gradeToUpdate);

        // map and return added grade object to A GradeViewDTO
        GradeViewDTO gradeViewDTO = new GradeViewDTO(gradeToUpdate);

        return ResponseEntity.ok(gradeViewDTO);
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

