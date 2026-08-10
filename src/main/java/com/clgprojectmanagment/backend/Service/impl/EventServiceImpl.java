package com.clgprojectmanagment.backend.Service.impl;


import com.clgprojectmanagment.backend.entity.event;
import com.clgprojectmanagment.backend.repository.EventRepository;
import com.clgprojectmanagment.backend.service.EventService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventServiceImpl implements EventService {

    private final EventRepository eventRepository;

    public EventServiceImpl(EventRepository eventRepository) {
        this.eventRepository = eventRepository;
    }

    @Override
    public event saveEvent(event event) {
        return eventRepository.save(event);
    }

    @Override
    public List<event> getAllEvents() {
        return eventRepository.findAll();
    }

    @Override
    public event getEventById(Long id) {
        return eventRepository.findById(id).orElse(null);
    }

    @Override
    public void deleteEvent(Long id) {
        eventRepository.deleteById(id);
    }
}
