package com.evcharging.apigateway.config;

import static org.springframework.cloud.gateway.server.mvc.filter.BeforeFilterFunctions.uri;
import static org.springframework.cloud.gateway.server.mvc.handler.GatewayRouterFunctions.route;
import static org.springframework.cloud.gateway.server.mvc.handler.HandlerFunctions.http;
import static org.springframework.web.servlet.function.RequestPredicates.path;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.function.RouterFunction;
import org.springframework.web.servlet.function.ServerResponse;

@Configuration
public class GatewayRoutesConfig {

    @Value("${USER_SERVICE_URL:http://localhost:8081}")
    private String userServiceUrl;

    @Value("${STATION_SERVICE_URL:http://localhost:8082}")
    private String stationServiceUrl;

    @Value("${BOOKING_SERVICE_URL:http://localhost:8083}")
    private String bookingServiceUrl;

    @Value("${BILLING_SERVICE_URL:http://localhost:8084}")
    private String billingServiceUrl;

    @Value("${TARIFF_SERVICE_URL:http://localhost:8085}")
    private String tariffServiceUrl;

    @Value("${ENERGY_SERVICE_URL:http://localhost:8086}")
    private String energyServiceUrl;

    @Bean
    public RouterFunction<ServerResponse> customGatewayRoutes() {
        return route("user-service")
                .route(path("/api/users/**"), http())
                .before(uri(userServiceUrl))
                .build()
                .and(route("station-service")
                        .route(path("/api/stations/**"), http())
                        .before(uri(stationServiceUrl))
                        .build())
                .and(route("booking-service")
                        .route(path("/api/bookings/**"), http())
                        .before(uri(bookingServiceUrl))
                        .build())
                .and(route("billing-service")
                        .route(path("/api/billing/**"), http())
                        .before(uri(billingServiceUrl))
                        .build())
                .and(route("tariff-service")
                        .route(path("/api/tariffs/**"), http())
                        .before(uri(tariffServiceUrl))
                        .build())
                .and(route("energy-monitoring-service")
                        .route(path("/api/energy/**"), http())
                        .before(uri(energyServiceUrl))
                        .build());
    }
}
