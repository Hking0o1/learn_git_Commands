package com.example.EmployeeFullStack.exception;

public class DuplicateEmployeeException extends RuntimeException{
    public DuplicateEmployeeException(String message) {
        super(message);
    }
}
