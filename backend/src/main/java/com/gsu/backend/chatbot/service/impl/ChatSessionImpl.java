package com.gsu.backend.chatbot.service.impl;

import com.gsu.backend.chatbot.domain.CreateChatSessionRequest;
import com.gsu.backend.chatbot.domain.entities.ChatSession;
import com.gsu.backend.chatbot.repository.ChatSessionRepository;
import com.gsu.backend.chatbot.service.ChatSessionService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ChatSessionImpl implements ChatSessionService {

    private final ChatSessionRepository chatSessionRepository;

    @Override
    public ChatSession saveSession(CreateChatSessionRequest createChatSessionRequest) {
        return null;
    }

}
