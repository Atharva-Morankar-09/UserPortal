package com.user.portal.config;

import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.OpenAPI;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class openApiConfig {

    @Bean
    public OpenAPI userAuthenticationApi(){
        return new OpenAPI()
                .info(new Info().title("User Authentication API")
                                .description("This is a REST API for User Authentication")
                                .version("v0.0.1")
                );
    }
}
