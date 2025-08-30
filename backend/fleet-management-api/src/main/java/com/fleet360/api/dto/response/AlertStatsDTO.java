package com.fleet360.api.dto.response;

import lombok.Data;

@Data
public class AlertStatsDTO {
    private long total;
    private long critical;
    private long high;
    private long medium;
    private long low;
    private long resolved;
    private long unresolved;
}
