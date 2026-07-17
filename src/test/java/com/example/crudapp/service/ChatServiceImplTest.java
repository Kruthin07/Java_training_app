package com.example.crudapp.service;

import org.junit.jupiter.api.Test;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpMethod;
import org.springframework.http.ResponseEntity;
import org.springframework.test.util.ReflectionTestUtils;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.ArgumentMatchers.anyString;
import static org.mockito.ArgumentMatchers.eq;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class ChatServiceImplTest {

    @Test
    void returnsFallbackMessageWhenOllamaIsUnavailable() {
        RestTemplate restTemplate = mock(RestTemplate.class);
        when(restTemplate.exchange(anyString(), eq(HttpMethod.POST), any(HttpEntity.class), eq(Map.class)))
                .thenThrow(new RestClientException("offline"));

        ChatServiceImpl chatService = new ChatServiceImpl(restTemplate);
        ReflectionTestUtils.setField(chatService, "ollamaBaseUrl", "http://localhost:11434");
        ReflectionTestUtils.setField(chatService, "model", "test-model");
        ReflectionTestUtils.setField(chatService, "temperature", 0.7d);

        String reply = chatService.getReply("Hello");

        assertThat(reply).contains("couldn't reach the local Ollama model");
    }
}
