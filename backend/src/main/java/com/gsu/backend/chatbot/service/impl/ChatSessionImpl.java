package com.gsu.backend.chatbot.service.impl;



import com.gsu.backend.chatbot.domain.entities.ChatSession;
import com.gsu.backend.chatbot.repository.ChatSessionRepository;
import com.gsu.backend.chatbot.service.ChatSessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
@RequiredArgsConstructor
public class ChatSessionImpl implements ChatSessionService {

    private final ChatSessionRepository chatSessionRepository;


    @Override
    public List<ChatSession> getAllChatSessions() {
        return chatSessionRepository.findAllByOrderByUpdatedAtDesc();
    }

    @Override
    public ChatSession getChatSession(String sessionId) {
        return chatSessionRepository.findBySessionId(sessionId);
    }
}
