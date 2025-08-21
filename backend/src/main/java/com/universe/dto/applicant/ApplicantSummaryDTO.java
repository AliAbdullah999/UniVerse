package com.universe.dto.applicant;

import com.universe.model.Applicant;

public record ApplicantSummaryDTO(
        Long id,
        String email,
        String firstName,
        String lastName
) {
    public ApplicantSummaryDTO(Applicant applicant) {
        this(
                applicant.getId(),
                applicant.getEmail(),
                applicant.getFirstName(),
                applicant.getLastName()
        );
    }
}
