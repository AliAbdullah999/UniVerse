package com.universe.dto.grade;

import com.universe.model.Grade;

public record GradeViewDTO(
        Long id,
        String studentId,
        String courseName,
        String semesterName,
        Double grade
) {
    public GradeViewDTO(Grade gradeObj) {
        this(
                gradeObj.getId(),
                gradeObj.getStudent().getStID(),
                gradeObj.getCourse().getCourseName(),
                gradeObj.getSemester().getSemesterName(),
                gradeObj.getGrade()
        );
    }
}
