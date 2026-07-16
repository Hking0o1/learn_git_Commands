package com.example.departmentFullStack.service;

import com.example.departmentFullStack.dto.DepartmentRequestDto;
import com.example.departmentFullStack.dto.DepartmentResponseDto;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface DepartmentService {
    public DepartmentResponseDto createEmployee(DepartmentRequestDto employeeRequestDto);
    public List<DepartmentResponseDto> getAllDepartment();
    public DepartmentResponseDto getDepartmentById(Long id);

}
