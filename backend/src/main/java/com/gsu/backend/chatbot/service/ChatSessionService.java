package com.gsu.backend.chatbot.service;

import com.gsu.backend.chatbot.domain.CreateChatSessionRequest;
import com.gsu.backend.chatbot.domain.entities.ChatSession;

public interface ChatSessionService {
    ChatSession saveSession(CreateChatSessionRequest createChatSessionRequest);
}
