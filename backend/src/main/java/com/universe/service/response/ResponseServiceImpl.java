package com.universe.service.response;

import com.universe.model.Applicant;
import com.universe.model.Response;
import com.universe.repository.ApplicantRepository;
import com.universe.repository.ResponseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class ResponseServiceImpl implements ResponseService {

    @Autowired
    ResponseRepository responseRepository;
    @Autowired
    ApplicantRepository applicantRepository;


    @Override
    public Optional<Response> findByApplicant(Applicant applicant) {
        return responseRepository.findByApplicant(applicant);
    }

    @Override
    public Optional<Response> getResponse(Long id) {
        return responseRepository.findById(id);
    }

    @Override
    public Optional<Response> addResponse(String applicantEmail, Response response) {
        Optional<Applicant> optionalApplicant = applicantRepository.findByEmail(applicantEmail);
        if (optionalApplicant.isEmpty()) return Optional.empty();

        Applicant applicant = optionalApplicant.get();

        Response existingResponse = applicant.getResponse();

        if (existingResponse != null) {
            // Update existing response
            existingResponse.setResponseText(response.getResponseText());
            existingResponse.setAccepted(response.isAccepted());
            responseRepository.save(existingResponse);
            return Optional.of(existingResponse);
        } else {
            // Create new response
            applicant.setResponse(response);
            response.setApplicant(applicant);
            responseRepository.save(response);
            applicantRepository.save(applicant);
            return Optional.of(response);
        }
    }

    @Override
    public Optional<Response> getResponseByApplicantEmail(String email) {
        Optional<Applicant> optionalApplicant = applicantRepository.findByEmail(email);
        return optionalApplicant.flatMap(responseRepository::findByApplicant);
    }

    @Override
    public Optional<Response> updateResponse(Long id, Response updatedResponse) {
        Optional<Response> optionalResponse = responseRepository.findById(id);
        if (optionalResponse.isEmpty()) return Optional.empty();

        Response existing = optionalResponse.get();
        existing.setResponseText(updatedResponse.getResponseText());
        existing.setAccepted(updatedResponse.isAccepted());

        return Optional.of(responseRepository.save(existing));
    }

    @Override
    public void deleteResponse(Long id) {
        responseRepository.deleteById(id);
    }

    @Override
    public Iterable<Response> getAllResponses() {
        return responseRepository.findAll();
    }
}
