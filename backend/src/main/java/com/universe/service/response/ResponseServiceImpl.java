package com.universe.service.response;

import com.universe.dto.applicant.ApplicantSummaryDTO;
import com.universe.dto.response.GetResponseDTO;
import com.universe.dto.response.ResponseDTO;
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
        Optional<Response> response = responseRepository.findById(id);

        return responseRepository.findById(id);
    }

    // Add response to Already saved applicant
    @Override
    public Optional<Response> addResponse(String applicantEmail, ResponseDTO dto) {
        Optional<Applicant> optionalApplicant = applicantRepository.findByEmail(applicantEmail);
        if (optionalApplicant.isEmpty()) return Optional.empty();

        Applicant applicant = optionalApplicant.get();

        Response existingResponse = applicant.getResponse();

        if (existingResponse != null) {
            // Update existing response
            existingResponse.setResponseText(dto.getResponseText());
            existingResponse.setAccepted(dto.isAccepted());
            responseRepository.save(existingResponse);
            return Optional.of(existingResponse);
        } else {
            // Create new response
            Response response = new Response();
            response.setResponseText(dto.getResponseText());
            response.setAccepted(dto.isAccepted());

            applicant.setResponse(response);
            response.setApplicant(applicant);
            responseRepository.save(response);
            applicantRepository.save(applicant);
            return Optional.of(response);
        }
    }

//    @Override
//    public Optional<Response> getResponseByApplicantEmail(String email) {
//        Optional<Applicant> optionalApplicant = applicantRepository.findByEmail(email);
//        return optionalApplicant.flatMap(responseRepository::findByApplicant);
//    }

    @Override
    public Optional<GetResponseDTO> getResponseByApplicantEmail(String email) {

        Optional<Applicant> optionalApplicant = applicantRepository.findByEmail(email);
        if (optionalApplicant.isEmpty())
            return Optional.empty();
        Applicant applicant = optionalApplicant.get();
        Optional<Response> optionalResponse = responseRepository.findByApplicant(applicant);
        if (optionalResponse.isEmpty())
            return Optional.empty();
        ApplicantSummaryDTO applicantSummaryDTO = new ApplicantSummaryDTO(applicant);
        GetResponseDTO getResponseDTO = new GetResponseDTO(optionalResponse.get(),applicantSummaryDTO);
        return Optional.of(getResponseDTO);
    }

    @Override
    public Optional<Response> updateResponse(Long id, ResponseDTO updatedDTO) {
        Optional<Response> optionalResponse = responseRepository.findById(id);
        if (optionalResponse.isEmpty()) return Optional.empty();

        Response existing = optionalResponse.get();
        existing.setResponseText(updatedDTO.getResponseText());
        existing.setAccepted(updatedDTO.isAccepted());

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
