package com.gsu.backend.users.exceptions;

import com.gsu.backend.users.domain.dto.ApiErrorResponse;
import lombok.Getter;

import java.util.List;

@Getter
public class ResetLinkAlreadySent extends RuntimeException {
    public List<ApiErrorResponse.FieldError> fieldErrors;

    public ResetLinkAlreadySent(String field, String message) {
        super(message);
        this.fieldErrors = List.of(
          ApiErrorResponse.FieldError.builder()
                  .message(message)
                  .field(field)
                  .build()
        );
    }


}
