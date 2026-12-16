package com.thesis.qosselector.service;

import java.util.Optional;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

public record QwsRecord(
        String serviceName,
        String wsdlAddress,
        double responseTime,
        double availability,
        double throughput,
        double successability,
        double reliability,
        double latency
) {

    static final int EXPECTED_COLUMNS = 11;

    private static final Pattern XML_ESCAPE = Pattern.compile("_x([0-9A-Fa-f]{4})_");

    static String decodeName(String raw) {
        Matcher m = XML_ESCAPE.matcher(raw);
        StringBuilder sb = new StringBuilder();
        while (m.find()) {
            m.appendReplacement(sb, Matcher.quoteReplacement(
                    String.valueOf((char) Integer.parseInt(m.group(1), 16))));
        }
        m.appendTail(sb);
        return sb.toString().trim();
    }

    public static Optional<QwsRecord> parse(String line) {
        String[] p = line.split(",", -1);
        if (p.length < EXPECTED_COLUMNS) {
            return Optional.empty();
        }
        try {
            String url = p[10].trim();
            if (url.isEmpty()) {
                return Optional.empty();
            }
            String name = decodeName(p[9]);
            if (name.isEmpty()) {
                name = url;
            }

            return Optional.of(new QwsRecord(
                    name,
                    url,
                    Double.parseDouble(p[0].trim()),   // Response Time
                    Double.parseDouble(p[1].trim()),   // Availability
                    Double.parseDouble(p[2].trim()),   // Throughput
                    Double.parseDouble(p[3].trim()),   // Successability
                    Double.parseDouble(p[4].trim()),   // Reliability
                    Double.parseDouble(p[7].trim())    // Latency
            ));
        } catch (NumberFormatException e) {
            return Optional.empty();
        }
    }
}