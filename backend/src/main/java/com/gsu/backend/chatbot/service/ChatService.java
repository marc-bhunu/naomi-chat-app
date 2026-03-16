package com.gsu.backend.chatbot.service;


import com.gsu.backend.chatbot.domain.CreateChatSessionRequest;
import com.gsu.backend.chatbot.domain.CreateMessageRequest;
import com.gsu.backend.chatbot.domain.entities.ChatMessage;

public interface ChatService {
    ChatMessage chat(CreateChatSessionRequest createChatSessionRequest, CreateMessageRequest createMessageRequest);
}
