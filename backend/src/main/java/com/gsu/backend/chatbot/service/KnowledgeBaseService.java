package com.gsu.backend.chatbot.service;



import com.gsu.backend.chatbot.domain.CreateKnowledgeBaseQuestionRequest;
import com.gsu.backend.chatbot.domain.entities.KnowledgeBase;
import org.springframework.data.domain.Page;

import java.util.UUID;

public interface KnowledgeBaseService {
    Page<KnowledgeBase> findAllQuestions(int pageNo, int pageSize);
    KnowledgeBase saveQuestion(CreateKnowledgeBaseQuestionRequest knowledgeBase);
    KnowledgeBase updateQuestion(UUID questionId, CreateKnowledgeBaseQuestionRequest knowledgeBase);
    void deleteQuestion(UUID questionId);
}
