package com.gsu.backend.chatbot.domain;

import com.gsu.backend.chatbot.domain.enums.SenderType;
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
public class CreateMessageRequest {

    @NotNull(message = "sender cannot be null")
    private SenderType sender;

    @NotBlank(message = "content cannot be blank")
    private String content;
}
