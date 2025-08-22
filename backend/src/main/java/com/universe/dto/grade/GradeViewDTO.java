package com.universe.dto.grade;

public record GradeViewDTO(
        Long id,
        String studentId,
        String courseName,
        String semesterName,
        Double grade
) {}