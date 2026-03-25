package com.rideshare.rideshare_backend.controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.rideshare.rideshare_backend.model.Route;
import com.rideshare.rideshare_backend.service.RouteService;

@RestController
public class RouteController {

    @Autowired
    private RouteService routeService;

    @GetMapping("/route")
    public List<Route> getAllRoutes() {
        return routeService.getAllRoutes();
    }

    @GetMapping("/route/{id}")
    public Route getRouteById(@PathVariable int id) {
        return routeService.getRouteById(id);
    }

    @PostMapping("/admin/addRoutes")
    public Route addRoute(@RequestBody Route route) {
        return routeService.saveRoute(route);
    }

    @PutMapping("/admin/editRoutes/{id}")
    public Route editRoute(@PathVariable int id, @RequestBody Route route) {
        route.setRouteId(id);
        return routeService.updateRoute(route);
    }

    @DeleteMapping("/admin/deleteRoutes/{id}")
    public String deleteRoute(@PathVariable int id) {
        routeService.deleteRoute(id);
        return "Route deleted successfully!";
    }
}