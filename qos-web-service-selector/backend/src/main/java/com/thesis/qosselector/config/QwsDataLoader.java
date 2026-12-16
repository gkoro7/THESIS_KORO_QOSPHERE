package com.thesis.qosselector.config;

import com.thesis.qosselector.service.QwsImportService;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class QwsDataLoader implements CommandLineRunner {

    private final QwsImportService qwsImportService;
    private final int importLimit;

    public QwsDataLoader(QwsImportService qwsImportService,
                         @Value("${qws.import.limit:0}") int importLimit) {
        this.qwsImportService = qwsImportService;
        this.importLimit = importLimit;
    }

    @Override
    public void run(String... args) {
        qwsImportService.importQwsDataset(importLimit);
    }
}
