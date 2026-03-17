package com.gsu.backend.chatbot.domain.dtos;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class TooManyRequestsResponse {
    int statusCode;
    String message;
}
