package com.example.departmentFullStack.mapper;

import com.example.departmentFullStack.dto.DepartmentRequestDto;
import com.example.departmentFullStack.dto.DepartmentResponseDto;
import com.example.departmentFullStack.entity.Department;

public class DtoMapper {
    public static Department toEntity(DepartmentRequestDto dto){
        Department department = new Department();
        department.setDepartmentName(dto.getDepartmentName());
        department.setDepartmentCode(dto.getDepartmentCode());
        department.setLocation(dto.getLocation());

        return department;
    }

    public static DepartmentResponseDto toDto(Department department){
        DepartmentResponseDto dto = new DepartmentResponseDto();
        dto.setId(department.getId());
        dto.setDepartmentName(department.getDepartmentName());
        dto.setDepartmentCode(department.getDepartmentCode());
        dto.setLocation(department.getLocation());

        return dto;
    }
}
