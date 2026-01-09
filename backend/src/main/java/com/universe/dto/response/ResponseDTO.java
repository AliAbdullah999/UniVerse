package com.universe.dto.response;

import lombok.Data;

import javax.validation.constraints.NotBlank;

@Data
public class ResponseDTO {
    private boolean accepted;
    @NotBlank
    private String responseText;
}
