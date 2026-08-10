package com.clgprojectmanagment.backend.repository;


import com.clgprojectmanagment.backend.entity.event;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EventRepository extends JpaRepository<event, Long> {

}