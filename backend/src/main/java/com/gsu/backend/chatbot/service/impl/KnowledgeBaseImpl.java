package com.gsu.backend.chatbot.service.impl;



import com.gsu.backend.chatbot.domain.CreateKnowledgeBaseQuestionRequest;
import com.gsu.backend.chatbot.domain.entities.KnowledgeBase;
import com.gsu.backend.chatbot.exception.KnowledgeBaseQuestionNotFoundException;
import com.gsu.backend.chatbot.repository.KnowledgeBaseRepository;
import com.gsu.backend.chatbot.service.KnowledgeBaseVectorStoreService;
import com.gsu.backend.chatbot.service.KnowledgeBaseService;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.UUID;


@Slf4j
@RequiredArgsConstructor
@Service
public class KnowledgeBaseImpl implements KnowledgeBaseService {

    private final KnowledgeBaseRepository knowledgeBaseRepository;
    private final KnowledgeBaseVectorStoreService knowledgeBaseVectorStoreService;

    @Override
    public Page<KnowledgeBase> findAllQuestions(int pageNo, int pageSize) {
        pageNo = Math.max(pageNo - 1, 0);
        Pageable pageable = PageRequest.of(pageNo, pageSize);
        return knowledgeBaseRepository.findAll(pageable);
    }

    @Transactional
    @Override
    public KnowledgeBase saveQuestion(CreateKnowledgeBaseQuestionRequest knowledgeBase) {
        log.info("Saving knowledge base question: {}", knowledgeBase);
        KnowledgeBase request = KnowledgeBase.builder()
                .category(knowledgeBase.getCategory())
                .question(knowledgeBase.getQuestion())
                .response(knowledgeBase.getResponse())
                .keywords(knowledgeBase.getKeywords())
                .build();
        KnowledgeBase savedQuestion = knowledgeBaseRepository.save(request);
        knowledgeBaseVectorStoreService.upsert(savedQuestion);
        return savedQuestion;
    }

    @Transactional
    @Override
    public KnowledgeBase updateQuestion(UUID questionId, CreateKnowledgeBaseQuestionRequest request) {
        log.info("Updating knowledge base question with id: {}", questionId);
        KnowledgeBase existing = knowledgeBaseRepository.findById(questionId)
                .orElseThrow(() ->
                        new KnowledgeBaseQuestionNotFoundException("id", "Question not found"));

        existing.setQuestion(request.getQuestion());
        existing.setCategory(request.getCategory());
        existing.setResponse(request.getResponse());
        existing.setKeywords(request.getKeywords());
        KnowledgeBase updatedQuestion = knowledgeBaseRepository.save(existing);
        knowledgeBaseVectorStoreService.upsert(updatedQuestion);
        return updatedQuestion;
    }

    @Transactional
    @Override
    public void deleteQuestion(UUID questionId) {
        log.info("Deleting knowledge base question with id: {}", questionId);
        knowledgeBaseRepository.findById(questionId).orElseThrow(() ->
                new KnowledgeBaseQuestionNotFoundException("id", "Question you are attempting to delete has not been found found"));
        knowledgeBaseRepository.deleteById(questionId);
        knowledgeBaseVectorStoreService.delete(questionId);
    }
}
