package com.gsu.backend.chatbot.service.impl;


import com.gsu.backend.chatbot.domain.CreateChatSessionRequest;
import com.gsu.backend.chatbot.domain.CreateMessageRequest;
import com.gsu.backend.chatbot.domain.entities.ChatMessage;
import com.gsu.backend.chatbot.domain.entities.ChatSession;
import com.gsu.backend.chatbot.domain.enums.SenderType;
import com.gsu.backend.chatbot.repository.ChatMessageRepository;
import com.gsu.backend.chatbot.repository.ChatSessionRepository;
import com.gsu.backend.chatbot.service.ChatService;
import jakarta.transaction.Transactional;
import lombok.extern.slf4j.Slf4j;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.ai.chat.client.advisor.vectorstore.QuestionAnswerAdvisor;
import org.springframework.ai.chat.messages.AssistantMessage;
import org.springframework.ai.chat.messages.Message;
import org.springframework.ai.chat.messages.UserMessage;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;

@Slf4j
@Service
public class ChatServiceImpl implements ChatService {

    private final ChatSessionRepository chatSessionRepository;
    private final ChatMessageRepository chatMessageRepository;
    private final ChatClient chatClient;
    private final QuestionAnswerAdvisor advisor;

    public ChatServiceImpl(ChatSessionRepository chatSessionRepository,
                           ChatMessageRepository chatMessageRepository,
                           ChatClient chatClient,
                           VectorStore vectorStore) {

        this.chatSessionRepository = chatSessionRepository;
        this.chatMessageRepository = chatMessageRepository;
        this.chatClient = chatClient;
        this.advisor = QuestionAnswerAdvisor.builder(vectorStore).build();
    }

    private ChatSession fetchChatSession(String sessionId) {
        ChatSession existing = chatSessionRepository.findBySessionId(sessionId);
        if (existing != null) return existing;

        ChatSession newSession = ChatSession.builder()
                .sessionId(sessionId)
                .build();

        return chatSessionRepository.save(newSession);
    }

    private Message convertToSpringMessage(ChatMessage chatMessage) {
        return switch (chatMessage.getSender()) {
            case USER -> new UserMessage(chatMessage.getContent());
            case BOT -> new AssistantMessage(chatMessage.getContent());
        };
    }


    private void saveUserMessage(ChatSession chatSession, CreateMessageRequest messageRequest){
        ChatMessage userMessage = ChatMessage.builder()
                .chatSession(chatSession)
                .sender(SenderType.USER)
                .content(messageRequest.getContent())
                .build();
        chatMessageRepository.save(userMessage);
    }

    private List<ChatMessage> getChatHistory(ChatSession chatSession){
        List<ChatMessage> history = chatMessageRepository
                .findTop20ByChatSessionOrderByCreatedAtDesc(chatSession);
          Collections.reverse(history);
          return history;
    }

    private List<Message> convertMessagesToSpringMessages(List<ChatMessage> chatHistory){
        return chatHistory.stream()
                .map(this::convertToSpringMessage)
                .toList();
    }


    private ChatMessage sendAIPromptMessage(List<Message> messages, ChatSession chatSession){
        String aiResponse = chatClient.prompt()
                .advisors(this.advisor)
                .messages(messages)
                .call()
                .content();
        ChatMessage aiMessage = ChatMessage
                .builder()
                .chatSession(chatSession)
                .sender(SenderType.BOT)
                .content(aiResponse)
                .build();
        chatMessageRepository.save(aiMessage);
        return aiMessage;
    }

    @Transactional
    @Override
    public ChatMessage chat(CreateChatSessionRequest sessionRequest, CreateMessageRequest messageRequest) {
        ChatSession chatSession = fetchChatSession(sessionRequest.getSessionId());
        saveUserMessage(chatSession, messageRequest);
        List<ChatMessage> chatHistory = getChatHistory(chatSession);
        List<Message> messages= convertMessagesToSpringMessages(chatHistory);
        return sendAIPromptMessage(messages, chatSession);
    }
}