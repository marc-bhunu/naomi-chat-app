package com.gsu.backend.chatbot.domain;



import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class CreateChatSessionRequest {

    @NotBlank(message = "sessionId cannot be blank")
    private String sessionId;

}
