package com.evcharging.apigateway.config;

import static org.springframework.cloud.gateway.server.mvc.filter.BeforeFilterFunctions.removeRequestHeader;
import static org.springframework.cloud.gateway.server.mvc.filter.BeforeFilterFunctions.setRequestHeader;
import static org.springframework.cloud.gateway.server.mvc.filter.BeforeFilterFunctions.uri;
import static org.springframework.cloud.gateway.server.mvc.handler.GatewayRouterFunctions.route;
import static org.springframework.cloud.gateway.server.mvc.handler.HandlerFunctions.http;
import static org.springframework.web.servlet.function.RequestPredicates.path;

import java.net.URI;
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

    private RouterFunction<ServerResponse> proxyRoute(String id, String pathPattern, String targetUrl) {
        String targetHost = URI.create(targetUrl).getAuthority();
        return route(id)
                .route(path(pathPattern), http())
                .before(removeRequestHeader("Host"))
                .before(setRequestHeader("Host", targetHost))
                .before(uri(targetUrl))
                .build();
    }

    @Bean
    public RouterFunction<ServerResponse> customGatewayRoutes() {
        return proxyRoute("user-service", "/api/users/**", userServiceUrl)
                .and(proxyRoute("station-service", "/api/stations/**", stationServiceUrl))
                .and(proxyRoute("booking-service", "/api/bookings/**", bookingServiceUrl))
                .and(proxyRoute("billing-service", "/api/billing/**", billingServiceUrl))
                .and(proxyRoute("tariff-service", "/api/tariffs/**", tariffServiceUrl))
                .and(proxyRoute("energy-monitoring-service", "/api/energy/**", energyServiceUrl));
    }
}
