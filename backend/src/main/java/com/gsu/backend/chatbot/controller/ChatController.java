package com.gsu.backend.chatbot.controller;


import com.gsu.backend.chatbot.domain.CreateChatSessionRequest;
import com.gsu.backend.chatbot.domain.CreateMessageRequest;
import com.gsu.backend.chatbot.domain.dtos.ChatMessageResponse;
import com.gsu.backend.chatbot.domain.entities.ChatMessage;
import com.gsu.backend.chatbot.mappers.ChatMessageMapper;
import com.gsu.backend.chatbot.service.ChatService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@RequestMapping("/api/v1/chat")
@RestController
@RequiredArgsConstructor
class ChatController {

    private final ChatService chatService;
    private final ChatMessageMapper chatMessageMapper;
    @PostMapping("/{sessionId}")
    public ResponseEntity<ChatMessageResponse> chat(@PathVariable String sessionId, @Valid @RequestBody CreateMessageRequest createMessageRequest){
        CreateChatSessionRequest createChatSessionRequest = new CreateChatSessionRequest();
        createChatSessionRequest.setSessionId(sessionId);
        ChatMessage message = chatService.chat(createChatSessionRequest, createMessageRequest);
        ChatMessageResponse response = chatMessageMapper.toChatMessageResponse(message);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

}