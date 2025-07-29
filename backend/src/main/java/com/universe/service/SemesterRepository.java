package com.universe.service;

import com.universe.model.Semester;
import org.springframework.data.repository.CrudRepository;

public interface SemesterRepository extends CrudRepository<Semester, Long> {

    Semester findBySemesterName(String semesterName);
}
