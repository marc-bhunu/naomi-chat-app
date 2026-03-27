package com.gsu.backend.chatbot.repository;


import com.gsu.backend.chatbot.domain.entities.ChatSession;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface ChatSessionRepository extends JpaRepository<ChatSession, UUID> {
    java.util.List<ChatSession> findAllByOrderByUpdatedAtDesc();
    ChatSession findBySessionId(String sessionId);
}
