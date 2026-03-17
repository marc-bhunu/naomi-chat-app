package com.gsu.backend.chatbot.service.impl;

import com.gsu.backend.chatbot.service.RateLimiterService;
import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.BucketConfiguration;
import io.github.bucket4j.Refill;
import io.github.bucket4j.distributed.proxy.ProxyManager;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.function.Supplier;


@RequiredArgsConstructor
@Service
@Slf4j
public class RateLimiterServiceImpl implements RateLimiterService {
    private final ProxyManager<String> proxyManager;

    @Override
    public Bucket resolveBucket(String ip) {
        Supplier<BucketConfiguration> configSupplier = getConfigSupplier();
        return proxyManager.builder()
                .build(ip, configSupplier);
    }

    private Supplier<BucketConfiguration> getConfigSupplier() {
        Refill refill = Refill.intervally(2, Duration.ofMinutes(1));
        Bandwidth limit = Bandwidth.classic(2, refill);
        return () -> BucketConfiguration.builder()
                .addLimit(limit)
                .build();
    }
}
