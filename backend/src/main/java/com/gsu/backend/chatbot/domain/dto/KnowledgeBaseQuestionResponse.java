package com.gsu.backend.chatbot.domain.dto;


import com.gsu.backend.chatbot.domain.enums.Category;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class KnowledgeBaseQuestionResponse {
    private Category category;
    private String question;
    private String response;
    private String keywords;
}
