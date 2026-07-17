package com.example.crudapp.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpMethod;
import org.springframework.http.MediaType;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Service
public class ChatServiceImpl implements ChatService {

    private final RestTemplate restTemplate;

    @Value("${spring.ai.ollama.base-url:http://localhost:11434}")
    private String ollamaBaseUrl;

    @Value("${spring.ai.ollama.chat.options.model:qwen3.5:0.8b}")
    private String model;

    @Value("${spring.ai.ollama.chat.options.temperature:0.7}")
    private double temperature;

    public ChatServiceImpl(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    @Override
    public String getReply(String message) {
        if (message == null || message.isBlank()) {
            return "Please send a question so I can help.";
        }

        try {
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);

            Map<String, Object> body = Map.of(
                    "model", model,
                    "prompt", message,
                    "stream", false,
                    "options", Map.of("temperature", temperature)
            );

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);
            Map<String, Object> response = restTemplate.exchange(
                    ollamaBaseUrl + "/api/generate",
                    HttpMethod.POST,
                    request,
                    Map.class
            ).getBody();

            if (response == null || response.get("response") == null) {
                return "The local model returned an empty response.";
            }

            return response.get("response").toString().trim();
        } catch (RestClientException ex) {
            return "I couldn't reach the local Ollama model. Please make sure Ollama is running and the model is installed.";
        }
    }
}
