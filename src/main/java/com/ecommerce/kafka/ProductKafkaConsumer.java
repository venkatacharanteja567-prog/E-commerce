package com.ecommerce.kafka;

import org.springframework.kafka.annotation.KafkaListener;
import org.springframework.stereotype.Service;

@Service
public class ProductKafkaConsumer {

    @KafkaListener(
            topics = "ecommerce-products",
            groupId = "ecommerce-product-group"
    )
    public void consumeProduct(Object product) {

        System.out.println("========== KAFKA PRODUCT RECEIVED ==========");
        System.out.println(product);
        System.out.println("============================================");
    }
}