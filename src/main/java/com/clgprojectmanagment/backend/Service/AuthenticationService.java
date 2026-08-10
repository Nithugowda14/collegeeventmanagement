package com.clgprojectmanagment.backend.Service;


import com.clgprojectmanagment.backend.dto.LoginRequest;
import com.clgprojectmanagment.backend.dto.LoginResponse;
import com.clgprojectmanagment.backend.dto.RegisterRequest;

public interface AuthenticationService {

    LoginResponse login(LoginRequest request);

    String register(RegisterRequest request);

}
