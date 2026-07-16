package com.example.EmployeeFullStack.services.impl;


import com.example.EmployeeFullStack.dto.EmployeeRequestDto;
import com.example.EmployeeFullStack.dto.EmployeeResponseDto;
import com.example.EmployeeFullStack.dto.EmployeeUpdateDto;
import com.example.EmployeeFullStack.entity.Employee;
import com.example.EmployeeFullStack.exception.DuplicateEmployeeException;
import com.example.EmployeeFullStack.exception.EmployeeNotFoundException;
import com.example.EmployeeFullStack.mapper.DtoMapper;
import com.example.EmployeeFullStack.repository.EmployeeRepo;
import com.example.EmployeeFullStack.services.EmployeeService;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeServiceimpl implements EmployeeService {

    public final EmployeeRepo employeeRepo;

    public EmployeeServiceimpl(EmployeeRepo employeeRepo){this.employeeRepo=employeeRepo;}

    @Override
    public EmployeeResponseDto createEmployee(EmployeeRequestDto employeeRequestDto) {
        if(employeeRepo.existsByEmail(employeeRequestDto.getEmail())){
            throw new DuplicateEmployeeException("Employee Already exists with email: "+ employeeRequestDto.getEmail());
        }
        if(employeeRepo.existsByEmployeeCode(employeeRequestDto.getEmployeeCode())){
            throw new DuplicateEmployeeException("Employee aready exists with code: "+ employeeRequestDto.getEmployeeCode());
        }
        Employee employee = DtoMapper.toEntity(employeeRequestDto);
        Employee savedEmployee = employeeRepo.save(employee);
        return DtoMapper.toDto(savedEmployee);
    }

    @Override
    public List<EmployeeResponseDto> getAllEmployees() {

        return employeeRepo.findAll()
                .stream()
                .map(DtoMapper::toDto)
                .toList();
    }

    @Override
    public EmployeeResponseDto getAllEmployeeById(Long id) {
        Employee existingEmployee = employeeRepo.findById(id).orElseThrow(() -> new EmployeeNotFoundException("Employee not Found with id: " + id));
        return DtoMapper.toDto(existingEmployee);

    }

    @Override
    public EmployeeResponseDto updateEmployee(Long id, EmployeeUpdateDto employeeUpdateDto) {
        Employee existingEmployee = employeeRepo.findById(id).orElseThrow(() -> new EmployeeNotFoundException("Employee not Found with id: " + id));
        if(employeeRepo.existsByEmailAndIdNot(employeeUpdateDto.getEmail(), id)){
            throw new DuplicateEmployeeException("Employee Already exists with email: "+ employeeUpdateDto.getEmail());
        }
        DtoMapper.updateEntity(existingEmployee, employeeUpdateDto);
        Employee updatedEmployee = employeeRepo.save(existingEmployee);
        return DtoMapper.toDto(updatedEmployee);
    }

    @Override
    public void deleteEmployee(Long id) {
        Employee existingEmployee = employeeRepo.findById(id).orElseThrow(() -> new EmployeeNotFoundException("Employee not Found with id: " + id));
//        if(!employeeRepo.existsById(id)){
//            throw new EmployeeNotFoundException("Employee Already exists with email: "+ id);
//        }
        employeeRepo.deleteById(id);

    }
}
