package com.gsu.backend.chatbot.controller;


import com.gsu.backend.chatbot.domain.CreateKnowledgeBaseQuestionRequest;
import com.gsu.backend.chatbot.domain.dtos.KnowledgeBaseQuestionResponse;
import com.gsu.backend.chatbot.domain.entities.KnowledgeBase;
import com.gsu.backend.chatbot.mappers.KnowledgeBaseMapper;
import com.gsu.backend.chatbot.service.KnowledgeBaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/faqs")
@RequiredArgsConstructor
public class KnowledgeBaseController {

    private final KnowledgeBaseService knowledgeBaseService;
    private final KnowledgeBaseMapper knowledgeBaseMapper;

    @GetMapping
    private ResponseEntity<Page<KnowledgeBaseQuestionResponse>> getAllQuestions(
            @RequestParam int pageNo,
            @RequestParam int pageSize
    ) {
        Page<KnowledgeBaseQuestionResponse> response = knowledgeBaseService.findAllQuestions(pageNo, pageSize)
                .map(knowledgeBaseMapper::toKnowledgeBaseQuestionResponse);
        return new ResponseEntity<>(response, HttpStatus.OK
        );
    }

    @PostMapping("/admin")
    private ResponseEntity<KnowledgeBaseQuestionResponse> createQuestion(@Valid @RequestBody CreateKnowledgeBaseQuestionRequest request) {
        KnowledgeBase knowledgeBaseEntity = knowledgeBaseService.saveQuestion(request);
        KnowledgeBaseQuestionResponse response =  knowledgeBaseMapper.toKnowledgeBaseQuestionResponse(knowledgeBaseEntity);
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PutMapping("/admin/{id}")
    public ResponseEntity<KnowledgeBaseQuestionResponse> updateQuestion(
            @PathVariable UUID id,
            @Valid @RequestBody CreateKnowledgeBaseQuestionRequest request) {
        KnowledgeBase updated = knowledgeBaseService.updateQuestion(id, request);
        KnowledgeBaseQuestionResponse response = knowledgeBaseMapper.toKnowledgeBaseQuestionResponse(updated);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/admin/{id}")
    public ResponseEntity<Void> deleteQuestion(@PathVariable UUID id) {
        knowledgeBaseService.deleteQuestion(id);
        return ResponseEntity.noContent().build();
    }
}

