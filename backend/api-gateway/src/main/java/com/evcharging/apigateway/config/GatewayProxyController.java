package com.evcharging.apigateway.config;

import jakarta.servlet.http.HttpServletRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.client.RestClient;

import java.net.URI;

@RestController
public class GatewayProxyController {

    private final RestClient restClient = RestClient.create();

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

    @RequestMapping("/api/users/**")
    public ResponseEntity<byte[]> proxyUsers(HttpServletRequest req, @RequestBody(required = false) byte[] body) {
        return forward(req, body, userServiceUrl);
    }

    @RequestMapping("/api/stations/**")
    public ResponseEntity<byte[]> proxyStations(HttpServletRequest req, @RequestBody(required = false) byte[] body) {
        return forward(req, body, stationServiceUrl);
    }

    @RequestMapping("/api/bookings/**")
    public ResponseEntity<byte[]> proxyBookings(HttpServletRequest req, @RequestBody(required = false) byte[] body) {
        return forward(req, body, bookingServiceUrl);
    }

    @RequestMapping("/api/billing/**")
    public ResponseEntity<byte[]> proxyBilling(HttpServletRequest req, @RequestBody(required = false) byte[] body) {
        return forward(req, body, billingServiceUrl);
    }

    @RequestMapping("/api/tariffs/**")
    public ResponseEntity<byte[]> proxyTariffs(HttpServletRequest req, @RequestBody(required = false) byte[] body) {
        return forward(req, body, tariffServiceUrl);
    }

    @RequestMapping("/api/energy/**")
    public ResponseEntity<byte[]> proxyEnergy(HttpServletRequest req, @RequestBody(required = false) byte[] body) {
        return forward(req, body, energyServiceUrl);
    }

    private ResponseEntity<byte[]> forward(HttpServletRequest req, byte[] body, String baseUrl) {
        String cleanBase = baseUrl.endsWith("/") ? baseUrl.substring(0, baseUrl.length() - 1) : baseUrl;
        String query = req.getQueryString();
        String target = cleanBase + req.getRequestURI() + (query != null ? "?" + query : "");

        HttpMethod method = HttpMethod.valueOf(req.getMethod());
        RestClient.RequestBodySpec spec = restClient.method(method).uri(URI.create(target));

        String auth = req.getHeader(HttpHeaders.AUTHORIZATION);
        if (auth != null) {
            spec.header(HttpHeaders.AUTHORIZATION, auth);
        }
        String contentType = req.getHeader(HttpHeaders.CONTENT_TYPE);
        if (contentType != null) {
            spec.header(HttpHeaders.CONTENT_TYPE, contentType);
        }
        if (body != null && body.length > 0 && method != HttpMethod.GET && method != HttpMethod.DELETE) {
            spec.body(body);
        }

        return spec.exchange((request, response) -> {
            byte[] responseBytes = response.getBody().readAllBytes();
            HttpHeaders headers = new HttpHeaders();
            MediaType respType = response.getHeaders().getContentType();
            if (respType != null) {
                headers.setContentType(respType);
            }
            return new ResponseEntity<>(responseBytes, headers, response.getStatusCode());
        });
    }
}
