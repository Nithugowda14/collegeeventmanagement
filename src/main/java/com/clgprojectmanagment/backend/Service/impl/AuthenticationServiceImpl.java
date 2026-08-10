package com.clgprojectmanagment.backend.Service.impl;



import com.clgprojectmanagment.backend.dto.LoginRequest;
import com.clgprojectmanagment.backend.dto.LoginResponse;
import com.clgprojectmanagment.backend.dto.RegisterRequest;
import com.clgprojectmanagment.backend.entity.Role;
import com.clgprojectmanagment.backend.entity.user;
import com.clgprojectmanagment.backend.repository.UserRepository;
import com.clgprojectmanagment.backend.security.JwtUtil;
import com.clgprojectmanagment.backend.service.AuthenticationService;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final AuthenticationManager authenticationManager;
    private final JwtUtil jwtUtil;

    public AuthenticationServiceImpl(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            AuthenticationManager authenticationManager,
            JwtUtil jwtUtil) {

        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.authenticationManager = authenticationManager;
        this.jwtUtil = jwtUtil;
    }

    @Override
    public LoginResponse login(LoginRequest request) {

        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        String token = jwtUtil.generateToken(request.getEmail());

        return new LoginResponse(token);
    }

    @Override
    public String register(RegisterRequest request) {

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email already registered";
        }

        user newUser = new user();

        newUser.setFullName(request.getFullName());
        newUser.setEmail(request.getEmail());
        newUser.setPassword(
                passwordEncoder.encode(request.getPassword())
        );
        newUser.setPhone(request.getPhone());
        newUser.setDepartment(request.getDepartment());
        newUser.setYear(request.getYear());

        if (request.getRole() == null) {
            newUser.setRole(Role.STUDENT);
        } else {
            newUser.setRole(request.getRole());
        }

        userRepository.save(newUser);

        return "Registration successful";
    }
}
