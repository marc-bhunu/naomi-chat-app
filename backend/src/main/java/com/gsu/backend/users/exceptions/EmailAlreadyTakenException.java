package com.gsu.backend.users.exceptions;

import com.gsu.backend.users.domain.dto.ApiErrorResponse;
import lombok.Getter;

import java.util.List;

@Getter
public class EmailAlreadyTakenException extends RuntimeException {

    public List<ApiErrorResponse.FieldError> fieldErrors;

    public EmailAlreadyTakenException(String field, String message) {
        super(message);
        this.fieldErrors = List.of(
                ApiErrorResponse.FieldError
                        .builder()
                        .field(field)
                        .message(message)
                        .build()
        );
    }
}
