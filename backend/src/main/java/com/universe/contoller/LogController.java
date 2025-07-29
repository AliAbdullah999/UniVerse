package com.universe.contoller;

import com.universe.model.Applicant;
import com.universe.model.Log;
import com.universe.model.Response;
import com.universe.service.ApplicantRepository;
import com.universe.service.LogRepository;
import com.universe.service.ResponseRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class LogController {

    @Autowired
    private LogRepository logRepository;

    @Autowired
    private ApplicantRepository applicantRepository;

    @Autowired
    private ResponseRepository responseRepository;

    @PostMapping(path = "/logs/{type}")
    public ResponseEntity<Void> addLog(@RequestBody Log log, @PathVariable("type") String type) {
        Optional<Applicant> optionalApplicant = applicantRepository.findByEmail(log.getApplicant().getEmail());
        if (optionalApplicant.isEmpty())
            return ResponseEntity.notFound().build();
        Applicant applicant = optionalApplicant.get();
        if (type.equals("signUp") || type.equals("apply")){
            Log logEntity = new Log(log.getLogType(),applicant,log.getDateCreated());
            logRepository.save(logEntity);
        }
        else if (type.equals("add Course") || type.equals("add Grades") || type.equals("update Course") || type.equals("add Semester")) {
            Log logEntity = new Log(log.getLogType(),log.getDateCreated());
            logRepository.save(logEntity);
        }
        else { // Response
            Response response = responseRepository.findByApplicant(applicant);
            Log logEntity = new Log(log.getLogType(),applicant,response,log.getDateCreated());
            logRepository.save(logEntity);
        }
        return ResponseEntity.noContent().build();
    }



    @PutMapping(path = "/logs/{id}")
    public ResponseEntity<Void> updateLog(@RequestBody Log log, @PathVariable("id") Long id) {
        Optional<Log> retrieved = logRepository.findById(id);
        if (retrieved.isPresent())
            logRepository.save(log);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping(path = "/logs/{id}")
    @ResponseStatus(HttpStatus.OK)
    public void deleteLog(@PathVariable("id") Long id) {
        logRepository.deleteById(id);
    }

    @GetMapping(path = "/logs")
    public Iterable<Log> getLogs() {
        return logRepository.findAll();
    }

    @GetMapping(path = "/logs/{id}")
    public Optional<Log> getLog(@PathVariable("id") Long id) {
        return logRepository.findById(id);
    }

}
