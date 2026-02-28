package com.gsu.backend.chatbot.domain;


import com.gsu.backend.chatbot.domain.enums.Category;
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


    @NotNull(message = "category cannot be null")
    private Category category;

    @NotBlank(message = "question cannot be blank")
    private String question;

    @NotBlank(message = "response cannot be blank")
    private String response;

    @NotBlank(message = "keywords cannot be blank")
    private String keywords;
}
