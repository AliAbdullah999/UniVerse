package com.universe.repository;

import com.universe.model.Applicant;
import com.universe.model.Response;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ResponseRepository extends JpaRepository<Response,Long> {
    @Query("SELECT r FROM Response r WHERE r.applicant = ?1")
    Optional<Response> findByApplicant(Applicant applicant);
}
