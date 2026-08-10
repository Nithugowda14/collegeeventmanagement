package com.clgprojectmanagment.backend.Service;

import com.clgprojectmanagment.backend.entity.user;
import java.util.List;

public interface UserService {
    user saveUser(user user);

    List<user> getAllUsers();

    user getUserById(Long id);

    void deleteUser(Long id);
}