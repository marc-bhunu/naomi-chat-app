package com.gsu.backend.chatbot.domain;


import com.gsu.backend.chatbot.domain.enums.KnowledgeType;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;




@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CreateKnowledgeBaseQuestionRequest {


    @NotNull(message = "knowledgeType cannot be null")
    private KnowledgeType knowledgeType;

    @NotBlank(message = "question cannot be blank")
    private String question;

    @NotBlank(message = "response cannot be blank")
    private String response;
}
