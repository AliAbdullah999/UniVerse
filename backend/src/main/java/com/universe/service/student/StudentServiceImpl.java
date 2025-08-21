package com.universe.service.student;

import com.universe.dto.student.AddStudentDTO;
import com.universe.model.Applicant;
import com.universe.model.Student;
import com.universe.repository.ApplicantRepository;
import com.universe.repository.StudentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentServiceImpl implements StudentService{

    @Autowired
    StudentRepository studentRepository;

    @Autowired
    ApplicantRepository applicantRepository;

    @Override
    public Optional<Student> addStudent(AddStudentDTO dto) {
        Optional<Applicant> optionalApplicant = applicantRepository.findById(dto.getApplicantId());
        // Check if applicant exist
        if (optionalApplicant.isEmpty())
            return Optional.empty();

        // Check if applicant is already a student
        Optional<Student> optionalStudent = studentRepository.findByApplicantId(dto.getApplicantId());
        if (optionalStudent.isPresent())
            return Optional.empty();

        Applicant applicant = optionalApplicant.get();
        Student student = new Student(applicant, dto.getStId());
        return Optional.of(studentRepository.save(student));
    }

    @Override
    public Optional<Student> getStudent(String id) {
        return studentRepository.findById(id);
    }

    @Override
    public List<Student> getStudents() {
        return studentRepository.findAll();
    }

    @Override
    public boolean deleteStudent(String id) {
        return false;
    }
}
