package com.clgprojectmanagment.backend.controller;

import com.clgprojectmanagment.backend.entity.;
import com.clgprojectmanagment.backend.service.EventService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/events")
@CrossOrigin(origins = "http://localhost:5173")
public class EventController {

    private final EventService eventService;

    public EventController(EventService eventService) {
        this.eventService = eventService;
    }

    @PostMapping
    public event createEvent(@RequestBody event event) {
        return eventService.saveEvent(event);
    }

    @GetMapping
    public List<event> getAllEvents() {
        return eventService.getAllEvents();
    }

    @GetMapping("/{id}")
    public event getEventById(@PathVariable Long id) {
        return eventService.getEventById(id);
    }

    @DeleteMapping("/{id}")
    public String deleteEvent(@PathVariable Long id) {
        eventService.deleteEvent(id);
        return "Event deleted successfully";
    }
}
