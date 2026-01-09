package com.universe.dto.grade;

import java.util.List;

public record GradeSubmissionResultDTO(
        String status,                 // "success" | "partial_success" | "failure"
        List<GradeViewDTO> addedGrades,
        List<String> notFoundStudentIds
) {}
