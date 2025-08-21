package com.universe.contoller;

import com.universe.dto.response.GetResponseDTO;
import com.universe.dto.response.ResponseDTO;
import com.universe.model.Response;
import com.universe.service.response.ResponseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class ResponseController {

    @Autowired
    ResponseService responseService;

    @PostMapping(path = "/responses/{applicantEmail}")
    public ResponseEntity<Void> addOrUpdateResponse(@RequestBody ResponseDTO dto, @PathVariable String applicantEmail) {
        Optional<Response> result = responseService.addResponse(applicantEmail, dto);
        return result.isPresent() ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @GetMapping(path = "/responses/{email}")
    public ResponseEntity<GetResponseDTO> getResponseByEmailApplicant(@PathVariable String email) {
        ResponseEntity<GetResponseDTO> getResponseDTOResponseEntity = responseService.getResponseByApplicantEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
        System.out.println("Response: " + getResponseDTOResponseEntity.getBody());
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
