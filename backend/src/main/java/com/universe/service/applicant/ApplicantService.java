package com.universe.service.applicant;

import com.universe.dto.applicant.AddApplicantDTO;
import com.universe.dto.applicant.UpdateApplicantDTO;
import com.universe.model.Applicant;

import java.util.Optional;

public interface ApplicantService {
    Optional<Applicant> addApplicant(AddApplicantDTO dto);
    Optional<Applicant> updateApplicant(String email, UpdateApplicantDTO dto);
    Optional<Applicant> getApplicantById(Long id);
    Iterable<Applicant> getApplicants();
    Optional<Applicant> getApplicantByEmail(String email);
    boolean deleteApplicant(Long id);
}