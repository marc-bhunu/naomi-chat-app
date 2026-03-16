package com.gsu.backend.chatbot.mappers;


import com.gsu.backend.chatbot.domain.dtos.KnowledgeBaseQuestionResponse;
import com.gsu.backend.chatbot.domain.entities.KnowledgeBase;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;


@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface
KnowledgeBaseMapper {
    KnowledgeBaseQuestionResponse toKnowledgeBaseQuestionResponse(KnowledgeBase knowledgeBase);
}

