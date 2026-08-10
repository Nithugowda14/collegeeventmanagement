package com.clgprojectmanagment.backend.Service;

import com.clgprojectmanagment.backend.entity.event;
import java.util.List;

public interface EventService {

    event saveEvent(event event);

    List<event> getAllEvents();

    event getEventById(Long id);

    void deleteEvent(Long id);
}
