package com.gsu.backend.chatbot.domain.dtos;

import com.gsu.backend.chatbot.domain.enums.SenderType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class ChatMessageResponse {
    private SenderType sender;
    private String content;
}
