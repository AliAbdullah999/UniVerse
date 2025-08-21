package com.universe.dto.response;

import com.universe.dto.applicant.ApplicantSummaryDTO;
import com.universe.model.Response;

import java.util.Date;

public record GetResponseDTO(
        Long id,
        ApplicantSummaryDTO applicantSummaryDTO,
        boolean accepted,
        String responseText,
        Date dateCreated
) {
    public GetResponseDTO(Response response, ApplicantSummaryDTO applicantSummaryDTO) {
        this(response.getId(),
                applicantSummaryDTO,
                response.isAccepted(),
                response.getResponseText(),
                response.getDateCreated());
    }
}
