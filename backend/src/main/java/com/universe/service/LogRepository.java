package com.universe.service;

import com.universe.model.Log;
import org.springframework.data.repository.CrudRepository;

import java.util.List;

public interface LogRepository extends CrudRepository<Log, Long> {
    List<Log> findByApplicantId(Long applicantId);
}
