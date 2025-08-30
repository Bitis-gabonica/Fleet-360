package com.fleet360.api.dto.response;

import lombok.Getter; import lombok.Setter;

@Getter @Setter
public class MaintenanceStatsResponseDTO {
    private Integer totalVehicles;
    private Integer enMaintenance;
    private Integer maintenancesPrevues;
    private Integer maintenancesRetard;

    private Long coutMensuel; // XOF

    @Getter @Setter
    public static class TechniciensBloc {
        private Integer disponibles;
        private Integer total;
    }

    private TechniciensBloc techniciens = new TechniciensBloc();
}