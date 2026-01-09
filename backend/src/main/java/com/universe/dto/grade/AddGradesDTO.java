package com.universe.dto.grade;

import lombok.Data;

import java.util.Map;

@Data
public class AddGradesDTO {
    private long courseId;
    private long semesterId;
    private Map<String, Double> grades;
}