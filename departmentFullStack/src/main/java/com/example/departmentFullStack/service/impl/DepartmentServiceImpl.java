package com.example.departmentFullStack.service.impl;

import com.example.departmentFullStack.dto.DepartmentRequestDto;
import com.example.departmentFullStack.dto.DepartmentResponseDto;
import com.example.departmentFullStack.service.DepartmentService;

import java.util.List;

public class DepartmentServiceImpl implements DepartmentService {

    @Override
    public DepartmentResponseDto createEmployee(DepartmentRequestDto employeeRequestDto) {
        return null;
    }

    @Override
    public List<DepartmentResponseDto> getAllDepartment() {
        return List.of();
    }

    @Override
    public DepartmentResponseDto getDepartmentById(Long id) {
        return null;
    }
}
