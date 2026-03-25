package com.gsu.backend.users.exceptions;


import com.gsu.backend.users.domain.dto.ApiErrorResponse;
import lombok.Getter;
import org.springframework.security.authentication.BadCredentialsException;

import java.util.List;

@Getter
public class AccountNotFoundException extends BadCredentialsException {
    public List<ApiErrorResponse.FieldError> fieldErrors;
    public AccountNotFoundException(String field,String message) {
        super(message);
        this.fieldErrors = List.of(
                ApiErrorResponse.FieldError.builder()
                        .field(field)
                        .message(message)
                        .build()
        );
    }
}
