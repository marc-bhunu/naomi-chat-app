package com.gsu.backend.chatbot.controller;

import com.gsu.backend.chatbot.domain.dtos.ChatSessionResponse;
import com.gsu.backend.chatbot.domain.entities.ChatSession;
import com.gsu.backend.chatbot.mappers.ChatSessionMapper;
import com.gsu.backend.chatbot.service.ChatSessionService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;


@Slf4j
@RestController
@RequestMapping("/api/v1/chat-session")
@RequiredArgsConstructor
public class ChatSessionController {


    private final ChatSessionService chatSessionService;
    private final ChatSessionMapper chatSessionMapper;

    @GetMapping
    public ResponseEntity<List<ChatSessionResponse>> getAllSessions() {
        List<ChatSessionResponse> sessions = chatSessionService.getAllChatSessions()
                .stream()
                .map(chatSessionMapper::toChatSessionResponse)
                .toList();
        return new ResponseEntity<>(sessions, HttpStatus.OK);
    }

    @GetMapping("/{sessionId}")
    public ResponseEntity<ChatSessionResponse> getSession(@PathVariable String sessionId) {
        ChatSession chatSession = chatSessionService.getChatSession(sessionId);
        ChatSessionResponse chatSessionResponse = chatSessionMapper.toChatSessionResponse(chatSession);
        return new ResponseEntity<>(chatSessionResponse, HttpStatus.OK);
    }


}

