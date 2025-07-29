package com.universe.contoller;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.universe.dto.applicant.AddApplicantDTO;
import com.universe.dto.applicant.UpdateApplicantDTO;

import com.universe.model.Applicant;
import com.universe.model.Log;
import com.universe.service.ApplicantRepository;
import com.universe.service.LogRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins="http://localhost:4200")
public class ApplicantController {

    @Autowired
    private ApplicantRepository applicantRepository;

    @Autowired
    private LogRepository logRepository;

//    @Autowired
//    private ApplicantMapper applicantMapper;

    @PostMapping(path = "/applicants")
    public ResponseEntity<Applicant> addApplicant(@RequestBody  AddApplicantDTO dto) {
        Optional<Applicant> optionalApplicant = applicantRepository.findByEmail(dto.getEmail());
        if (optionalApplicant.isPresent()) return ResponseEntity.status(HttpStatus.CONFLICT).build();

        Applicant applicant = new Applicant();
        applicant.setEmail(dto.getEmail());
        applicant.setPassword(dto.getPassword());
        applicant.setFirstName(dto.getFirstName());
        applicant.setLastName(dto.getLastName());
        Applicant saved = applicantRepository.save(applicant);
        return new ResponseEntity<>(saved, HttpStatus.CREATED);
    }

    @PutMapping(path = "/applicants/{email}")
    public ResponseEntity<Applicant> updateApplicant(@RequestBody UpdateApplicantDTO dto, @PathVariable("email") String email) throws JsonProcessingException {

        Optional<Applicant> optionalApplicant = applicantRepository.findByEmail(email);
        if (optionalApplicant.isEmpty()) return ResponseEntity.notFound().build();

        Applicant applicant = optionalApplicant.get();

        // Map fields from DTO to the entity
        applicant.setDateApplied(dto.getDateApplied());
        applicant.setBirth(dto.getBirth());
        applicant.setGender(dto.getGender());
        applicant.setNationality(dto.getNationality());
        applicant.setDegree(dto.getDegree());
        applicant.setApplyFor(dto.getApplyFor());
        applicant.setJob(dto.getJob());
        applicant.setAboutApplicant(dto.getAboutApplicant());
        applicant.setAddress(dto.getAddress());
        applicant.setCity(dto.getCity());
        applicant.setMobile(dto.getMobile());
        applicant.setPhone(dto.getPhone());
        applicant.setHasMedicalCondition(dto.isHasMedicalCondition());
        applicant.setMedicalConditions(dto.getMedicalConditions());
        applicant.setHearAboutUsWays(applicant.getHearAboutUsWays());
        //Pass And Visa
        applicant.setPassCountry(dto.getPassCountry());
        applicant.setPassNumber(dto.getPassNumber());
        applicant.setPassExpiry(dto.getPassExpiry());
        applicant.setHasVisa(dto.isHasVisa());
        applicant.setVisaType(dto.getVisaType());
        applicant.setVisaNumber(dto.getVisaNumber());
        applicant.setVisaExpiry(dto.getVisaExpiry());
        //Course Selection
        applicant.setWishListStr(dto.processWishList(applicant.getWishList()));
        applicant.setWishList(dto.getWishList());
//        applicantMapper.updateApplicantFromDto(dto, applicant);

        applicantRepository.save(applicant);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping(path = "/applicants/{id}")
    @ResponseStatus(HttpStatus.OK)
    public void deleteApplicant(@PathVariable("id") Long id) {
        List<Log> logs = logRepository.findByApplicantId(id);
        logs.forEach(log -> log.setApplicant(null));
        logRepository.saveAll(logs);
        applicantRepository.deleteById(id);
    }

    @GetMapping(path = "/applicants")
    public Iterable<Applicant> getApplicants() {

        return applicantRepository.findAll();
    }

    @GetMapping(path = "/applicants/{id}")
    public Applicant getApplicant(@PathVariable("id") Long id, HttpServletRequest request) {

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

        return applicantRepository.findById(id).orElse(null);
    }
}

