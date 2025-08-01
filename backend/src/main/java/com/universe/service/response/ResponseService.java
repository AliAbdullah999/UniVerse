package com.universe.service.response;

import com.universe.model.Applicant;
import com.universe.model.Response;

import java.util.Optional;

public interface ResponseService {
    Optional<Response> findByApplicant(Applicant applicant);
    Optional<Response> getResponse(Long id);
    Optional<Response> addResponse(String applicantEmail, Response response);
    Optional<Response> updateResponse(Long id, Response response);
    void deleteResponse(Long id);
    Iterable<Response> getAllResponses();
    Optional<Response> getResponseByApplicantEmail(String email);
}
