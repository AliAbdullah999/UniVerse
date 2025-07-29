package com.universe.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import javax.persistence.*;

@Entity
@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class Admin {
    //@TODO: @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Id
    @GeneratedValue
    @Column(name = "id", nullable = false)
    private Long id;

    private String email;
    private String password;
    private String firstName;
    private String lastName;

    private String position;
    private String mobileNum;


}
