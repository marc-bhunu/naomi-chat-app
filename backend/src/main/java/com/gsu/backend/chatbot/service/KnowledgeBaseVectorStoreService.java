package com.gsu.backend.chatbot.service;

import com.gsu.backend.chatbot.domain.entities.KnowledgeBase;
import lombok.RequiredArgsConstructor;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class KnowledgeBaseVectorStoreService {

    private final VectorStore vectorStore;

    public void upsert(KnowledgeBase knowledgeBase) {
        vectorStore.add(List.of(toDocument(knowledgeBase)));
    }

    public void upsertAll(List<KnowledgeBase> knowledgeBaseEntries) {
        if (knowledgeBaseEntries == null || knowledgeBaseEntries.isEmpty()) {
            return;
        }

        List<Document> documents = knowledgeBaseEntries.stream()
                .map(this::toDocument)
                .toList();

        vectorStore.add(documents);
    }

    public void delete(UUID knowledgeBaseId) {
        vectorStore.delete(List.of(knowledgeBaseId.toString()));
    }

    private Document toDocument(KnowledgeBase knowledgeBase) {
        String content = """
                category: %s
                question: %s
                keywords: %s
                answer: %s
                """.formatted(
                knowledgeBase.getCategory(),
                knowledgeBase.getQuestion(),
                knowledgeBase.getKeywords(),
                knowledgeBase.getResponse()
        );

        return Document.builder()
                .id(knowledgeBase.getId().toString())
                .text(content)
                .metadata("knowledgeBaseId", knowledgeBase.getId().toString())
                .metadata("category", knowledgeBase.getCategory().name())
                .build();
    }
}
