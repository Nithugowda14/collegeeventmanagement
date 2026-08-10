package com.clgprojectmanagment.backend.controller;

import com.clgprojectmanagment.backend.entity.Attendance;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin
public class Attendancecontroller {

    private final Attendancecontroller attendancecontroller;

    public Attendancecontroller(Attendancecontroller attendancecontroller) {
        this.attendancecontroller = attendancecontroller;
    }

    @PostMapping
    public Attendance saveAttendance(@RequestBody Attendance attendance) {
        return attendancecontroller.saveAttendance(attendance);
    }
}
