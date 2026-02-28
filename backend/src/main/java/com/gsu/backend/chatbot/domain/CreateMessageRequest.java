package com.gsu.backend.chatbot.domain;

import com.gsu.backend.chatbot.domain.enums.SenderType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public class CreateMessageRequest {

    @NotBlank(message = "sessionId cannot be blank")
    private String sessionId;

    @NotNull(message = "sender cannot be null")
    private SenderType sender;

    @NotBlank(message = "content cannot be blank")
    private String content;
}
