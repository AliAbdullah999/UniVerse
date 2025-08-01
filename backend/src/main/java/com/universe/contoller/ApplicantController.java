package com.universe.contoller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.universe.dto.applicant.AddApplicantDTO;
import com.universe.dto.applicant.UpdateApplicantDTO;

import com.universe.mapper.ApplicantMapper;
import com.universe.model.Applicant;
import com.universe.repository.LogRepository;
import com.universe.service.applicant.ApplicantService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class ApplicantController {


    @Autowired
    private LogRepository logRepository;

    @Autowired
    private ApplicantMapper applicantMapper;

    @Autowired
    private ApplicantService applicantService;

    @PostMapping("/applicants")
    public ResponseEntity<Applicant> add(@RequestBody AddApplicantDTO dto) {
        return applicantService.addApplicant(dto)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.badRequest().build());
    }


    @PutMapping(path = "/applicants/{email}")
    public ResponseEntity<Applicant> updateApplicant(@RequestBody UpdateApplicantDTO dto, @PathVariable("email") String email) throws JsonProcessingException {
        return applicantService.updateApplicant(email, dto)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping(path = "/applicants/{id}")
    @ResponseStatus(HttpStatus.OK)
    public ResponseEntity<Void> deleteApplicant(@PathVariable("id") Long id) {
        boolean deleted = applicantService.deleteApplicant(id);
        return deleted ? ResponseEntity.noContent().build() : ResponseEntity.notFound().build();
    }

    @GetMapping(path = "/applicants")
    public Iterable<Applicant> getApplicants() {
        return applicantService.getApplicants();
    }

    @GetMapping(path = "/applicants/{id}")
    public ResponseEntity<Applicant> getApplicant(@PathVariable("id") Long id, HttpServletRequest request) {

        System.out.println("----- Incoming Request Info -----");
        System.out.println("Method: " + request.getMethod());                          // GET
        System.out.println("Request URI: " + request.getRequestURI());                // /applicants/1
        System.out.println("Query String: " + request.getQueryString());              // null (or ?param=value if present)
        System.out.println("Full URL: " + request.getRequestURL());                   // http://localhost:8080/applicants/1

        System.out.println("Headers:");
        request.getHeaderNames().asIterator().forEachRemaining(name -> {
            System.out.println("  " + name + ": " + request.getHeader(name));
        });

        System.out.println("PathVariable id: " + id);
        System.out.println("----------------------------------");

        return applicantService.getApplicantById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}