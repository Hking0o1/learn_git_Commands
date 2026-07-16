package com.example.EmployeeFullStack.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Date;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class EmployeeResponseDto {

    private Long id;

    private String employeeCode;

    private String name;

    private String email;

    private String department;

    private String designation;

    private BigDecimal salary;

    private LocalDate joiningDate;

    private Boolean active;

}
