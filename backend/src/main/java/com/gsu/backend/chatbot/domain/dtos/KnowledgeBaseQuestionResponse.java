package com.gsu.backend.chatbot.domain.dtos;


import com.gsu.backend.chatbot.domain.enums.Category;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.UUID;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class KnowledgeBaseQuestionResponse {
    private UUID id;
    private Category category;
    private String question;
    private String response;
    private String keywords;
}
