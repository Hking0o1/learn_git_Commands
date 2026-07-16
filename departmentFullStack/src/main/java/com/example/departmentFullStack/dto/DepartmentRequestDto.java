package com.example.departmentFullStack.dto;

import jakarta.persistence.Column;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class DepartmentRequestDto {

    @NotBlank(message="Department Code cant be blank")
    @Size(min=2, max=20, message = "Department Code must be b/w 2 and 20")
    @Column(nullable = false)
    private String departmentCode;

    @NotBlank(message=" Department name cant be blank")
    @Size(min=2, max=50, message = "Department name must be b/w 2 and 50")
    @Column(nullable = false)
    private String DepartmentName;

    @Size(max=100, message = "Designation must be under 100 letters")
    @Column
    private String location;

}
