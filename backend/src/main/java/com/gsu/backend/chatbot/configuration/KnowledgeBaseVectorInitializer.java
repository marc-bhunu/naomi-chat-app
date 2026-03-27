package com.gsu.backend.chatbot.configuration;

import com.gsu.backend.chatbot.repository.KnowledgeBaseRepository;
import com.gsu.backend.chatbot.service.KnowledgeBaseVectorStoreService;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Slf4j
@Configuration
@RequiredArgsConstructor
public class KnowledgeBaseVectorInitializer {

    private final KnowledgeBaseRepository knowledgeBaseRepository;
    private final KnowledgeBaseVectorStoreService knowledgeBaseVectorStoreService;

    @Bean
    ApplicationRunner syncKnowledgeBaseVectors(
            @Value("${app.knowledge-base.vector.backfill-on-startup:true}") boolean backfillOnStartup
    ) {
        return args -> {
            if (!backfillOnStartup) {
                log.info("Knowledge base vector backfill on startup is disabled.");
                return;
            }

            var knowledgeBaseEntries = knowledgeBaseRepository.findAll();
            if (knowledgeBaseEntries.isEmpty()) {
                log.info("No knowledge base entries found for vector backfill.");
                return;
            }

            knowledgeBaseVectorStoreService.upsertAll(knowledgeBaseEntries);
            log.info("Synchronized {} knowledge base vectors on startup.", knowledgeBaseEntries.size());
        };
    }
}
