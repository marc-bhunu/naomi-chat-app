package com.gsu.backend.chatbot.mappers;



import com.gsu.backend.chatbot.domain.dtos.ChatSessionResponse;
import com.gsu.backend.chatbot.domain.entities.ChatSession;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.ReportingPolicy;

@Mapper(
        componentModel = "spring",
        unmappedTargetPolicy = ReportingPolicy.IGNORE
)
public interface ChatSessionMapper {

    @Mapping(source = "sessionId", target = "sessionId")
    @Mapping(source = "createdAt", target = "createdAt")
    @Mapping(source = "updatedAt", target = "updatedAt")
    @Mapping(source = "messages", target = "messages")
    ChatSessionResponse toChatSessionResponse(ChatSession chatSession);
}