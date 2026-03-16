package com.gsu.backend.chatbot.exception;

import com.gsu.backend.chatbot.domain.dtos.ApiErrorResponse;
import lombok.Getter;

import java.util.List;

@Getter
public class KnowledgeBaseQuestionNotFoundException extends RuntimeException {

    public List<ApiErrorResponse.FieldError> fieldErrors;

    public KnowledgeBaseQuestionNotFoundException(String field, String message) {
        super(message);
        this.fieldErrors = List.of(ApiErrorResponse.FieldError.builder()
                .field(field)
                .message(message)
                .build());
    }
}
