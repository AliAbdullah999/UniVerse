package com.universe.service.applicant;

import com.universe.dto.applicant.AddApplicantDTO;
import com.universe.dto.applicant.UpdateApplicantDTO;
import com.universe.model.Applicant;
import com.universe.model.Log;
import com.universe.repository.ApplicantRepository;
import com.universe.mapper.ApplicantMapper;
import com.universe.service.log.LogService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
public class ApplicantServiceImpl implements ApplicantService {

    @Autowired
    ApplicantRepository applicantRepository;
    @Autowired
    ApplicantMapper applicantMapper;
    @Autowired
    LogService logService;

    @Override
    @Transactional
    public Optional<Applicant> addApplicant(AddApplicantDTO dto) {
        if (applicantRepository.findByEmail(dto.getEmail()).isPresent()) {
            return Optional.empty();
        }
        Applicant applicant = applicantMapper.toEntity(dto);
        return Optional.of(applicantRepository.save(applicant));
    }

    @Override
    @Transactional
    public Optional<Applicant> updateApplicant(String email, UpdateApplicantDTO dto) {
        Optional<Applicant> optionalApplicant = applicantRepository.findByEmail(email);
        if (optionalApplicant.isEmpty()) {
            return Optional.empty();
        }
        Applicant applicant = optionalApplicant.get();
        applicantMapper.updateApplicantFromDto(dto, applicant);
        return Optional.of(applicantRepository.save(applicant));
    }

    @Override
    public Optional<Applicant> getApplicantByEmail(String email) {
        return applicantRepository.findByEmail(email);
    }

    @Override
    @Transactional
    public boolean deleteApplicant(Long id) {
        Optional<Applicant> optionalApplicant = applicantRepository.findById(id);
        if (optionalApplicant.isEmpty()) {
            return false;
        }
        Applicant applicant = optionalApplicant.get();
        List<Log> logs = logService.findByApplicantId(id);
        logs.forEach(log -> log.setApplicant(null));
        logService.addLogs(logs);
        applicantRepository.deleteById(id);
        return true;
    }

    @Override
    public Optional<Applicant> getApplicantById(Long id) {
        return applicantRepository.findById(id);
    }

    @Override
    public Iterable<Applicant> getApplicants() {
        return applicantRepository.findAll();
    }
}