package com.gsu.backend.chatbot.repository;


import com.gsu.backend.chatbot.domain.entities.ChatMessage;
import com.gsu.backend.chatbot.domain.entities.ChatSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;
@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, UUID> {
    List<ChatMessage> findTop20ByChatSessionOrderByCreatedAtDesc(ChatSession chatSession);
}
