package com.clgprojectmanagment.backend.Service;


import com.clgprojectmanagment.backend.entity.Attendance;
import com.clgprojectmanagment.backend.repository.AttendanceRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class AttendanceService {

    private final AttendanceRepository attendanceRepository;

    public AttendanceService(AttendanceRepository attendanceRepository) {
        this.attendanceRepository = attendanceRepository;
    }


    public Attendance saveAttendance(Attendance attendance) {
        return attendanceRepository.save(attendance);
    }


    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAll();
    }


    public Attendance getAttendanceById(Long id) {
        return attendanceRepository.findById(id).orElse(null);
    }
}