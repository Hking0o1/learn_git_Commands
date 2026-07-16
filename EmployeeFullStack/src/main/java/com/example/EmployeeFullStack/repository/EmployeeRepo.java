package com.example.EmployeeFullStack.repository;

import com.example.EmployeeFullStack.entity.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface EmployeeRepo extends JpaRepository<Employee, Long> {

    boolean existsByEmail(String email);
    boolean existsByEmployeeCode(String EmployeeCode);
    boolean existsByEmailAndIdNot(String email, Long id);

}
