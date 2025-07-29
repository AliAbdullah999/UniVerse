package com.universe.dto.applicant;

import com.universe.model.Response;
import com.universe.model.Wish;
import lombok.Data;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import javax.validation.constraints.Past;
import javax.validation.constraints.Future;
import javax.validation.constraints.Pattern;

import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;

@Data
public class UpdateApplicantDTO {

    private Response response;

    // Personal Info
    @Past(message = "Birth date must be in the past")
    private Date birth;

    @Size(max = 25, message = "Nationality must not exceed 25 characters")
    private String nationality;

    @Size(max = 20, message = "Degree must not exceed 20 characters")
    private String degree;

    private Date dateApplied;

    @NotBlank(message = "Application type is required")
    private String applyFor;

    @Size(max = 20, message = "Job must not exceed 20 characters")
    private String job;

    @Pattern(regexp = "Male|Female|Other", message = "Gender must be 'Male', 'Female', or 'Other'")
    private String gender;

    @Size(max = 1000, message = "About applicant must not exceed 1000 characters")
    private String aboutApplicant;

    // Contact Details
    @Size(max = 255, message = "Address must not exceed 255 characters")
    private String address;

    @Size(max = 30, message = "City must not exceed 30 characters")
    private String city;

    private String mobile;

    private String phone;

    private boolean hasMedicalCondition;

    private List<String> medicalConditions;

    private List<@NotBlank(message = "Hear about us field cannot be blank") String> hearAboutUsWays;

    // Passport and Visa
    @Size(max = 100, message = "Passport country must not exceed 100 characters")
    private String passCountry;

    @Size(max = 50, message = "Passport number must not exceed 50 characters")
    private String passNumber;

    @Future(message = "Passport expiry date must be in the future")
    private Date passExpiry;

    private boolean hasVisa;

    @Size(max = 50, message = "Visa type must not exceed 50 characters")
    private String visaType;

    @Size(max = 50, message = "Visa number must not exceed 50 characters")
    private String visaNumber;

    @Future(message = "Visa expiry date must be in the future")
    private Date visaExpiry;

    // Course Selection
    private List<Wish> wishList;

    private List<@NotBlank(message = "Wish list entry cannot be blank") String> wishListStr;

    public List<String> processWishList(List<Wish> wishList) {
        if (wishList == null) return Collections.emptyList();
        StringBuilder stringBuilder;
        List<String> wishes = new ArrayList<>();
        for (Wish wish : wishList) {
            stringBuilder = new StringBuilder();
            stringBuilder.append(wish.getFaculty()).append(": ");
            stringBuilder.append(wish.getDepartment());
            wishes.add(stringBuilder.toString());
        }
        return wishes;
    }
}
