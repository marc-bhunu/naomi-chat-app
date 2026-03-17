package com.gsu.backend.chatbot.controller;


import com.gsu.backend.chatbot.domain.CreateChatSessionRequest;
import com.gsu.backend.chatbot.domain.CreateMessageRequest;
import com.gsu.backend.chatbot.domain.dtos.ChatMessageResponse;
import com.gsu.backend.chatbot.domain.entities.ChatMessage;
import com.gsu.backend.chatbot.mappers.ChatMessageMapper;
import com.gsu.backend.chatbot.service.ChatService;
import com.gsu.backend.chatbot.service.RateLimiterService;
import io.github.bucket4j.Bucket;
import jakarta.servlet.http.HttpServletRequest;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;

@Slf4j
@RequestMapping("/api/v1/chat")
@RestController
@RequiredArgsConstructor
class ChatController {

    private final ChatService chatService;
    private final ChatMessageMapper chatMessageMapper;
    private final RateLimiterService rateLimiterService;

    @PostMapping("/{sessionId}")
    public ResponseEntity<ChatMessageResponse> chat(
            @PathVariable String sessionId,
            @Valid @RequestBody CreateMessageRequest createMessageRequest,
            HttpServletRequest request) {

        String ip = getClientIP(request);
        log.info("{}", ip);

        Bucket bucket = rateLimiterService.resolveBucket(ip);

        if (!bucket.tryConsume(1)) {
            return ResponseEntity
                    .status(HttpStatus.TOO_MANY_REQUESTS)
                    .build();
        }

        CreateChatSessionRequest createChatSessionRequest = new CreateChatSessionRequest();
        createChatSessionRequest.setSessionId(sessionId);
        ChatMessage message = chatService.chat(createChatSessionRequest, createMessageRequest);
        ChatMessageResponse response = chatMessageMapper.toChatMessageResponse(message);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    private String getClientIP(HttpServletRequest request) {
        String xfHeader = request.getHeader("X-Forwarded-For");
        if (xfHeader == null) {
            return request.getRemoteAddr();
        }
        return xfHeader.split(",")[0];
    }
}