package com.gsu.backend.chatbot.repository;

import com.gsu.backend.chatbot.domain.entities.KnowledgeBase;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface KnowledgeBaseRepository extends JpaRepository<KnowledgeBase, UUID> {
}
