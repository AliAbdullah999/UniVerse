package com.universe.service.response;

import com.universe.dto.response.GetResponseDTO;
import com.universe.dto.response.ResponseDTO;
import com.universe.model.Applicant;
import com.universe.model.Response;

import java.util.Optional;

public interface ResponseService {
    Optional<Response> findByApplicant(Applicant applicant);
    Optional<Response> getResponse(Long id);
    Optional<Response> addResponse(String applicantEmail, ResponseDTO dto);
    Optional<Response> updateResponse(Long id, ResponseDTO dto);
    void deleteResponse(Long id);
    Iterable<Response> getAllResponses();
    Optional<GetResponseDTO> getResponseByApplicantEmail(String email);
}
