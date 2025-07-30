package com.universe.mapper;

import com.universe.dto.applicant.AddApplicantDTO;
import org.mapstruct.*;
import com.universe.model.Applicant;
import com.universe.dto.applicant.UpdateApplicantDTO;

@Mapper(componentModel = "spring")
public interface ApplicantMapper {

    // Map only non-null fields from DTO to Entity
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(
            target = "wishListStr",
            expression = "java(dto.processWishList(dto.getWishList()))"
    )
    void updateApplicantFromDto(UpdateApplicantDTO dto, @MappingTarget Applicant applicant);

    // Create new applicant from AddApplicantDTO
    Applicant toEntity(AddApplicantDTO dto);
}