package com.universe.service.log;

import com.universe.model.Applicant;
import com.universe.model.Log;
import com.universe.model.Response;
import com.universe.repository.LogRepository;
import com.universe.service.applicant.ApplicantService;
import com.universe.service.response.ResponseService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.Iterator;
import java.util.List;
import java.util.Optional;

@Service
public class LogServiceImpl implements LogService {
    @Autowired
    LogRepository logRepository;
    @Autowired
    ApplicantService applicantService;
    @Autowired
    ResponseService responseService;

    @Override
    public Optional<Log> addLog(Log log, String type) {
        Optional<Applicant> optionalApplicant = applicantService.getApplicantByEmail(log.getApplicant().getEmail());
        if (optionalApplicant.isEmpty())
            return Optional.empty();

        Applicant applicant = optionalApplicant.get();
        Log logEntity;

        if (type.equals("signUp") || type.equals("apply")) {
            logEntity = new Log(log.getLogType(), applicant, log.getDateCreated());
        }
        else if (type.equals("add Course") || type.equals("add Grades") ||
                type.equals("update Course") || type.equals("add Semester")) {
            logEntity = new Log(log.getLogType(), log.getDateCreated());
        }
        else { // Response
            Optional<Response> optionalResponse = responseService.findByApplicant(applicant);
            if (optionalResponse.isEmpty())
                return Optional.empty();
            logEntity = new Log(log.getLogType(), applicant, optionalResponse.get(), log.getDateCreated());
        }

        Log savedLog = logRepository.save(logEntity);
        return Optional.of(savedLog);
    }

    @Override
    public Optional<Log> updateLog(Log log, Long id) {
        Optional<Log> retrieved = logRepository.findById(id);
        if (retrieved.isPresent())
            return Optional.of(logRepository.save(log));
        return Optional.empty();
    }

    @Override
    public Optional<Log> addLog(Log log) {
        return Optional.of(logRepository.save(log));
    }

    @Override
    public List<Log> findByApplicantId(Long applicantId) {
        return logRepository.findByApplicantId(applicantId);
    }

    @Override
    public void deleteLog(Long id) {
        logRepository.deleteById(id);
    }

    @Override
    public Optional<Log> getLog(Long id) {
        return logRepository.findById(id);
    }

    @Override
    public List<Log> getAllLogs() {
        return logRepository.findAll();
    }

    @Override
    public List<Log> addLogs(List<Log> logs) {
        return logRepository.saveAll(logs);
    }
}
