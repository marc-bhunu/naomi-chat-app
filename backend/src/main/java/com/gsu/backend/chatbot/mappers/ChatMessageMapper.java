package com.gsu.backend.chatbot.mappers;



import com.gsu.backend.chatbot.domain.dtos.ChatMessageResponse;
import com.gsu.backend.chatbot.domain.entities.ChatMessage;
import org.mapstruct.Mapper;
import org.mapstruct.ReportingPolicy;

@Mapper(componentModel = "spring", unmappedTargetPolicy = ReportingPolicy.IGNORE)
public interface ChatMessageMapper {
    ChatMessageResponse toChatMessageResponse(ChatMessage chatMessage);
}
