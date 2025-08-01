package com.universe.contoller;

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
    public ResponseEntity<Void> addOrUpdateResponse(@RequestBody Response response, @PathVariable String applicantEmail) {
        Optional<Response> result = responseService.addResponse(applicantEmail, response);
        return result.isPresent() ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @GetMapping(path = "/responses/{email}")
    public ResponseEntity<Response> getResponseByEmailApplicant(@PathVariable String email) {
        ResponseEntity<Response> response = responseService.getResponseByApplicantEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
        System.out.println("Response: " + response.getBody());
        return response;
    }

    @PutMapping(path = "/responses/{id}")
    public ResponseEntity<Void> updateResponse(@RequestBody Response response, @PathVariable Long id) {
        Optional<Response> updated = responseService.updateResponse(id, response);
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
