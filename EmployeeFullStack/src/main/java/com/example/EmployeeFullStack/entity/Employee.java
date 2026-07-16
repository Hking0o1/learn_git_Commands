package com.example.EmployeeFullStack.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.Date;

@Entity
@Table(name="employee")
@Getter @Setter @AllArgsConstructor @NoArgsConstructor
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message="Employee Code cant be blank")
    @Size(min=3, max=50, message = "Employee Code must be b/w 3 and 50")
    @Column(nullable = false)
    private String employeeCode;

    @NotBlank(message=" Name cant be blank")
    @Size(min=3, max=50, message = "Name must be b/w 3 and 50")
    @Column(nullable = false)
    private String name;

    @Email(message = "Not Valid Email")
    @NotBlank(message="Email cant be blank")
    @Size(min=3, max=50, message = "Email must be b/w 3 and 50")
    @Column(nullable = false)
    private String email;

    @NotBlank(message="Department  cant be blank")
    @Size(min=3, max=50, message = "Department must be b/w 3 and 50")
    @Column(nullable = false)
    private String department;

    @NotBlank(message="Designation  cant be blank")
    @Size(min=2, max=50, message = "Designation must be b/w 2 and 50")
    @Column(nullable = false)
    private String designation;

    @NotNull(message="Salary can't be Null")
    @Positive(message = "Salary must be greater than zero")
    @Digits(integer=8, fraction=2, message = " salary should have max 8 digits and 2 Decimal Places")
    @Column(nullable = false)
    private BigDecimal salary;

    @NotNull(message="Joining Date can't be Null")
    @PastOrPresent(message = "Joining Date can't be in the Future")
    @Column(nullable = false)
    private LocalDate joiningDate;

    @NotNull(message = "Active can't be null")
    @Column(nullable = false)
    private Boolean active;





}
