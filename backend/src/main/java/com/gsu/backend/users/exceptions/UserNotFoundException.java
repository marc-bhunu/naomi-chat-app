package com.gsu.backend.users.exceptions;

import com.gsu.backend.users.domain.dto.ApiErrorResponse;
import lombok.Getter;

import java.util.List;

@Getter
public class UserNotFoundException extends RuntimeException {
    public List<ApiErrorResponse.FieldError> fieldErrors;

    public UserNotFoundException(String field, String message) {
        super(message);
        this.fieldErrors = List.of(
                ApiErrorResponse.FieldError.builder()
                        .message(message)
                        .field(field)
                        .build()
        );
    }


}