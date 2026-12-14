package com.ecommerce.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.data.redis.connection.RedisConnectionFactory;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.data.redis.serializer.GenericJacksonJsonRedisSerializer;
import org.springframework.data.redis.serializer.StringRedisSerializer;
import tools.jackson.databind.json.JsonMapper;

@Configuration
public class RedisConfig {

    @Bean
    public RedisTemplate<String, Object> redisTemplate(
            RedisConnectionFactory connectionFactory) {

        RedisTemplate<String, Object> template = new RedisTemplate<>();

        template.setConnectionFactory(connectionFactory);

        // Key serializer
        template.setKeySerializer(
                new StringRedisSerializer()
        );

        // JSON value serializer
        template.setValueSerializer(
                new GenericJacksonJsonRedisSerializer(
                        JsonMapper.builder().build()
                )
        );

        // Hash key serializer
        template.setHashKeySerializer(
                new StringRedisSerializer()
        );

        // Hash value serializer
        template.setHashValueSerializer(
                new GenericJacksonJsonRedisSerializer(
                        JsonMapper.builder().build()
                )
        );

        template.afterPropertiesSet();

        return template;
    }
}