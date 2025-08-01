package com.universe.contoller;

import com.universe.dto.student.AddStudentDTO;
import com.universe.model.Applicant;
import com.universe.model.Student;
import com.universe.repository.ApplicantRepository;
import com.universe.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.Optional;

@RestController
@CrossOrigin(origins="http://localhost:4200") // Tell spring boot to get request from 4200
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private ApplicantRepository applicantRepository;

    @PostMapping(path="/students")
    public ResponseEntity<Void> addStudent(@RequestBody AddStudentDTO input) {

        Applicant applicant = applicantRepository.findById(input.getApplicantId()).orElseThrow();
        //todo: Check if applicant is already a student
        // add applicantId to student when creating it
        // check  if StudentRepository.findByApplicantId returns something
        // if yes throw studentExistException
        Student student = new Student(applicant, input.getStId());
        studentRepository.save(student);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping(path = "/students/{id}")
    @ResponseStatus(HttpStatus.OK)
    public void deleteStudent(@PathVariable("id") String id) {
        studentRepository.deleteById(id);
    }

    @GetMapping(path="/students")
    public Iterable<Student> getStudents() {
        return studentRepository.findAll();
    }

    @GetMapping(path="/students/{id}")
    public ResponseEntity<Student> getStudent(@PathVariable("id") String id, HttpServletRequest request) {
        System.out.println("----- Incoming Request Info -----");
        System.out.println("Method: " + request.getMethod());                          // GET
        System.out.println("Request URI: " + request.getRequestURI());                // /applicants/1
        System.out.println("Query String: " + request.getQueryString());              // null (or ?param=value if present)
        System.out.println("Full URL: " + request.getRequestURL());                   // http://localhost:8080/students/1

        System.out.println("Headers:");
        request.getHeaderNames().asIterator().forEachRemaining(name -> {
            System.out.println("  " + name + ": " + request.getHeader(name));
        });

        System.out.println("PathVariable id: " + id);
        System.out.println("----------------------------------");
        Optional<Student> student = studentRepository.findById(id);
        return student.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

}

