package com.universe.dto.grade;

import lombok.Data;

@Data
public class AddGradeDTO {
    private long courseId;
    private long semesterId;
    private GradeEntry gradeEntry;

    public record GradeEntry(String stId, Double grade){}

}
