package com.gsu.backend.chatbot.domain.dto;

import java.time.LocalDateTime;
import java.util.List;


public class ChatSessionResponse {
    private String sessionId;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private List<ChatMessageResponse> messages;
}
