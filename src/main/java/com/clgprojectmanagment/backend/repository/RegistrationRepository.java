package com.clgprojectmanagment.backend.repository;

import com.clgprojectmanagment.backend.entity.Registration;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RegistrationRepository extends JpaRepository<Registration, Long> {

}
