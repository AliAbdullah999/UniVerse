package com.universe.contoller;

import com.universe.model.Applicant;
import com.universe.model.Log;
import com.universe.model.Response;
import com.universe.repository.ApplicantRepository;
import com.universe.repository.LogRepository;
import com.universe.repository.ResponseRepository;
import com.universe.service.applicant.ApplicantService;
import com.universe.service.log.LogService;
import com.universe.service.response.ResponseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "http://localhost:4200")
public class LogController {

    @Autowired
    private LogService logService;

    @Autowired
    private ApplicantService applicantService;

    @Autowired
    private ResponseService responseService;

    @PostMapping(path = "/logs/{type}")
    public ResponseEntity<Void> addLog(@RequestBody Log log, @PathVariable("type") String type) {
        Optional<Log> added = logService.addLog(log,type);
        if (added.isEmpty())
            return ResponseEntity.badRequest().build();
        return ResponseEntity.noContent().build();
    }

    @PutMapping(path = "/logs/{id}")
    public ResponseEntity<Void> updateLog(@RequestBody Log log, @PathVariable("id") Long id) {
        Optional<Log> optionalLog = logService.updateLog(log,id);
        if (optionalLog.isPresent())
            return ResponseEntity.noContent().build();
        return ResponseEntity.badRequest().build();
    }

    @DeleteMapping(path = "/logs/{id}")
    @ResponseStatus(HttpStatus.OK)
    public void deleteLog(@PathVariable("id") Long id) {
        logService.deleteLog(id);
    }

    @GetMapping(path = "/logs")
    public List<Log> getLogs() {
        return logService.getAllLogs();
    }

    @GetMapping(path = "/logs/{id}")
    public Optional<Log> getLog(@PathVariable("id") Long id) {
        return logService.getLog(id);
    }

}