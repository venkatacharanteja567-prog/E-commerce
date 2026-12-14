package com.ecommerce.kafka;

import org.springframework.kafka.core.KafkaTemplate;
import org.springframework.stereotype.Service;

@Service
public class ProductKafkaProducer {

    private static final String TOPIC = "ecommerce-products";

    private final KafkaTemplate<String, Object> kafkaTemplate;

    public ProductKafkaProducer(KafkaTemplate<String, Object> kafkaTemplate) {
        this.kafkaTemplate = kafkaTemplate;
    }

    public void sendProduct(Object product) {
        kafkaTemplate.send(TOPIC, product);
    }
}