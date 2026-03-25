package com.rideshare.rideshare_backend.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.rideshare.rideshare_backend.model.Booking;
import com.rideshare.rideshare_backend.repository.BookingRepository;

@Service
public class BookingService {

    @Autowired
    private BookingRepository bookingRepository;

    // Max 4 persons per car - business rule
    public String saveBooking(Booking booking) {
        int currentCount = bookingRepository
            .countByEmployee_UsernameAndBookingDate(
                booking.getEmployee().getUsername(),
                booking.getBookingDate()
            );
        if (currentCount >= 4) {
            return "Car is full! Maximum 4 persons allowed.";
        }
        bookingRepository.save(booking);
        return "Booking confirmed!";
    }

    public Booking getBookingById(int id) {
        return bookingRepository.findById(id).orElse(null);
    }

    public List<Booking> getAllBookings() {
        return bookingRepository.findAll();
    }

    public List<Booking> getBookingsByCustomer(String customerId) {
        return bookingRepository.findByCustomer_CustomerId(customerId);
    }

    public void deleteBooking(int id) {
        bookingRepository.deleteById(id);
    }
}