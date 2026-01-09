package com.universe.mapper;

import com.universe.dto.applicant.AddApplicantDTO;
import com.universe.dto.applicant.UpdateApplicantDTO;
import com.universe.model.Applicant;
import com.universe.model.Wish;
import org.mapstruct.*;

import java.util.ArrayList;
import java.util.Collections;
import java.util.List;

@Mapper(componentModel = "spring")
public interface ApplicantMapper {

    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    @Mapping(
            target = "wishListStr",
            expression = "java(processWishList(dto.getWishList()))"
    )
    void updateApplicantFromDto(UpdateApplicantDTO dto, @MappingTarget Applicant applicant);

    Applicant toEntity(AddApplicantDTO dto);

    // helper method for mapping
    default List<String> processWishList(List<Wish> wishList) {
        if (wishList == null) return Collections.emptyList();
        List<String> wishes = new ArrayList<>();
        for (Wish wish : wishList) {
            wishes.add(wish.getFaculty() + ": " + wish.getDepartment());
        }
        return wishes;
    }
}
