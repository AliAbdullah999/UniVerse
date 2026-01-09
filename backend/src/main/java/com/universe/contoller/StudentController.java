package com.universe.contoller;

import com.universe.dto.student.AddStudentDTO;
import com.universe.model.Student;
import com.universe.service.student.StudentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@CrossOrigin(origins="http://localhost:4200") // Tell spring boot to get request from 4200
public class StudentController {

    @Autowired
    private StudentService studentService;

    @PostMapping(path="/students")
    public ResponseEntity<Student> addStudent(@RequestBody AddStudentDTO dto) {
        return studentService.addStudent(dto)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.badRequest().build());
    }

    @DeleteMapping(path = "/students/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable("id") String id) {
        boolean deleted = studentService.deleteStudent(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @GetMapping(path="/students")
    public List<Student> getStudents() {
        return studentService.getStudents();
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
        return studentService.getStudent(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

}

