package com.universe.dto.course;

import lombok.Data;

import javax.validation.constraints.Max;
import javax.validation.constraints.Min;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;

@Data
public class CourseDTO {

    @NotBlank
    @Size(max = 25, message = "Course name must be less than 25 characters")
    private String courseName;

    @Size(max = 254, message = "Description must be less than 255 characters")
    private String description;

    @Min(1)
    @Max(4)
    @NotBlank
    private int units;
}
