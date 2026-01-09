package com.universe.contoller;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import com.universe.dto.response.GetResponseDTO;
import com.universe.dto.response.ResponseDTO;
import com.universe.model.Response;
import com.universe.service.response.ResponseService;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@Slf4j
@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class ResponseController {

    @Autowired
    ResponseService responseService;

    private static final Logger logger = LoggerFactory.getLogger(ResponseController.class);

    @PostMapping(path = "/responses/{applicantEmail}")
    public ResponseEntity<Void> addOrUpdateResponse(@RequestBody ResponseDTO dto, @PathVariable String applicantEmail) {
        Optional<Response> result = responseService.addResponse(applicantEmail, dto);
        return result.isPresent() ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @GetMapping(path = "/responses/{email}")
    public ResponseEntity<GetResponseDTO> getResponseByEmailApplicant(@PathVariable String email) {
        logger.info("Fetching response for applicant email: {}", email);

        ResponseEntity<GetResponseDTO> getResponseDTOResponseEntity = responseService.getResponseByApplicantEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());

        if (getResponseDTOResponseEntity.hasBody()) {
            logger.info("Found response: {}", getResponseDTOResponseEntity.getBody());
        } else {
            logger.warn("No response found for applicant with email: {}", email);
        }

        return getResponseDTOResponseEntity;
    }

    @PutMapping(path = "/responses/{id}")
    public ResponseEntity<Void> updateResponse(@RequestBody ResponseDTO dto, @PathVariable Long id) {
        Optional<Response> updated = responseService.updateResponse(id, dto);
        return updated.isPresent() ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @DeleteMapping(path = "/responses/{id}")
    @ResponseStatus(HttpStatus.OK)
    public void deleteResponse(@PathVariable Long id) {
        responseService.deleteResponse(id);
    }

    @GetMapping(path = "/responses")
    public Iterable<Response> getResponses() {
        return responseService.getAllResponses();
    }

}
