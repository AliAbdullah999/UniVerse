package com.universe.service;

import com.universe.model.Applicant;
import com.universe.model.Response;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ResponseRepository extends CrudRepository<Response,Long> {
    @Query("SELECT r FROM Response r WHERE r.applicant = ?1")
    Response findByApplicant(Applicant applicant);
}
