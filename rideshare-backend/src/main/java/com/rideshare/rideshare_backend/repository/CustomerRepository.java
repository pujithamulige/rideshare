package com.rideshare.rideshare_backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.rideshare.rideshare_backend.model.Customer;

@Repository
public interface CustomerRepository extends JpaRepository<Customer, String> {
    Customer findByEmailId(String emailId);
}