package com.gsu.backend.chatbot.advices;


import com.gsu.backend.chatbot.domain.dtos.ApiErrorResponse;
import com.gsu.backend.chatbot.exception.ChatSessionNotFoundException;
import com.gsu.backend.chatbot.exception.KnowledgeBaseQuestionNotFoundException;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@Slf4j
@RestControllerAdvice
public class ErrorController {
    @ExceptionHandler(KnowledgeBaseQuestionNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleQuestionNotFoundException(KnowledgeBaseQuestionNotFoundException ex) {
        ApiErrorResponse response = ApiErrorResponse.builder()
                .status(HttpStatus.NOT_FOUND.value())
                .message("Question you are trying to access no longer exists, please refresh")
                .errors(ex.getFieldErrors())
                .build();

        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }

    @ExceptionHandler(ChatSessionNotFoundException.class)
    public ResponseEntity<ApiErrorResponse> handleQuestionNotFoundException(ChatSessionNotFoundException ex) {
        ApiErrorResponse response = ApiErrorResponse.builder()
                .status(HttpStatus.NOT_FOUND.value())
                .message("The chat session you are looking for has not been found yet")
                .errors(ex.getFieldErrors())
                .build();

        return new ResponseEntity<>(response, HttpStatus.NOT_FOUND);
    }
}
