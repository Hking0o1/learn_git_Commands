package com.example.EmployeeFullStack.services;

import com.example.EmployeeFullStack.dto.EmployeeRequestDto;
import com.example.EmployeeFullStack.dto.EmployeeResponseDto;
import com.example.EmployeeFullStack.dto.EmployeeUpdateDto;

import java.util.List;

public interface EmployeeService {

    public EmployeeResponseDto createEmployee(EmployeeRequestDto employeeRequestDto);
    public List<EmployeeResponseDto> getAllEmployees();
    public EmployeeResponseDto getAllEmployeeById(Long id);
    public EmployeeResponseDto updateEmployee(Long id, EmployeeUpdateDto employeeUpdateDto);
    void deleteEmployee(Long id);
}
