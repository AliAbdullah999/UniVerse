package com.universe.dto.student;

import lombok.Data;

import javax.validation.constraints.NotBlank;

@Data
public class AddStudentDTO {

    private long applicantId;
    @NotBlank
    private String stId;
}
