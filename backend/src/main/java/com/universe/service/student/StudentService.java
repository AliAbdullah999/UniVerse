package com.universe.service.student;

import com.universe.dto.student.AddStudentDTO;
import com.universe.model.Student;

import java.util.List;
import java.util.Optional;

public interface StudentService {
    public Optional<Student> addStudent(AddStudentDTO dto);
    public Optional<Student> getStudent(String id);
    public List<Student> getStudents();
    public boolean deleteStudent(String id);
}
