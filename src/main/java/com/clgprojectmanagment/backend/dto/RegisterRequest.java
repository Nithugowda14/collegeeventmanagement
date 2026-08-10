package com.clgprojectmanagment.backend.dto;

import com.clgprojectmanagment.backend.entity.Role;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class RegisterRequest {

    private String fullName;
    private String email;
    private String password;
    private String phone;
    private String department;
    private String year;
    private Role role;

}
