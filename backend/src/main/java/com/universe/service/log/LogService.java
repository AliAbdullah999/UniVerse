package com.universe.service.log;

import com.universe.model.Log;

import java.util.Iterator;
import java.util.List;
import java.util.Optional;

public interface LogService {
    Optional<Log> addLog(Log log, String type);
    Optional<Log> addLog(Log log);
    Optional<Log> updateLog(Log log, Long id);
    List<Log> findByApplicantId(Long applicantId);
    void deleteLog(Long id);
    Optional<Log> getLog(Long id);
    List<Log> getAllLogs();
    List<Log> addLogs(List<Log> logs);
}
