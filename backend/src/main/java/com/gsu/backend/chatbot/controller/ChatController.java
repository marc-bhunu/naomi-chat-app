package com.gsu.backend.chatbot.controller;


import lombok.RequiredArgsConstructor;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/chat")
@RequiredArgsConstructor
public class ChatController {
    private final ChatClient chatClient;

    @GetMapping
    public String generation() {
        return this.chatClient.prompt()
                .user("Hello, how are you?")
                .call()
                .content();
    }



}
