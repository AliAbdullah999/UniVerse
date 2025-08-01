package com.universe.repository;

import com.universe.model.Applicant;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface ApplicantRepository extends CrudRepository<Applicant, Long> {

    Optional<Applicant> findByEmail(String email);

}
