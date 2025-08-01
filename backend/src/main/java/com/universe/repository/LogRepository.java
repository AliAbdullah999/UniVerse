package com.universe.repository;

import com.universe.model.Log;
import org.springframework.data.jpa.repository.JpaRepository;


import java.util.List;

public interface LogRepository extends JpaRepository<Log, Long> {
    List<Log> findByApplicantId(Long applicantId);
}
