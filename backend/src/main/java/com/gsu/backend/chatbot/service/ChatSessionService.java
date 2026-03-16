package com.gsu.backend.chatbot.service;




import com.gsu.backend.chatbot.domain.entities.ChatSession;

import java.util.List;

public interface ChatSessionService {
    List<ChatSession> getAllChatSessions();
    ChatSession getChatSession(String sessionId);
}
