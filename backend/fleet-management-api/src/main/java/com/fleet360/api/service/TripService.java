package com.fleet360.api.service;

import com.fleet360.api.dto.response.TripDto;
import com.fleet360.api.entity.Telemetry;
import com.fleet360.api.entity.Vehicle;
import com.fleet360.api.repository.TelemetryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.*;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class TripService {

    private final TelemetryRepository telemetryRepository;

    // Seuils (ajuste selon tes devices)
    private static final double MOVING_SPEED_KMH = 5.0;      // départ si vitesse >= 5
    private static final double STOP_SPEED_KMH   = 3.0;      // arrêt si < 3
    private static final long   STOP_MIN_MIN     = 3;        // arrêt >= 3 minutes
    private static final long   GAP_END_MIN      = 15;       // fin trajet si trou de données >= 15 min
    private static final double MAX_PLAUSIBLE_SPEED = 220.0; // km/h

    public List<TripDto> findDailyTripsForVehicle(Vehicle vehicle, LocalDate day) {
        LocalDateTime from = day.atStartOfDay();
        LocalDateTime to   = day.plusDays(1).atStartOfDay();

        // Récupère tous les points du jour
        List<Telemetry> all = telemetryRepository
                .findByVehicleIdAndTimestampBetweenOrderByTimestamp(vehicle.getId(), from, to);

        // Nettoyage minimal
        all = all.stream()
                .filter(t -> t.getLatitude()!=null && t.getLongitude()!=null && t.getTimestamp()!=null)
                .collect(Collectors.toList());

        List<Segment> segments = segment(all);
        List<TripDto> out = new ArrayList<>(segments.size());
        long seq = 1;

        for (Segment seg : segments) {
            TripDto dto = buildFrontTripDto(vehicle, seg, day, seq++);
            out.add(dto);
        }
        return out;
    }

    // ---------- segmentation ----------
    private List<Segment> segment(List<Telemetry> pts) {
        List<Segment> res = new ArrayList<>();
        if (pts.isEmpty()) return res;

        Telemetry prev = null;
        boolean inTrip = false;
        Segment current = null;

        // variables arrêt courant
        LocalDateTime stopStart = null;
        boolean inStop = false;

        for (Telemetry t : pts) {
            double speed = safe(t.getSpeed());
            boolean moving = (Boolean.TRUE.equals(t.getIgnitionStatus())) || speed >= MOVING_SPEED_KMH;

            if (prev != null && minutesBetween(prev.getTimestamp(), t.getTimestamp()) >= GAP_END_MIN && inTrip) {
                // Fin par gap
                closeIfValid(current, res);
                inTrip = false; current = null; inStop = false; stopStart = null;
            }

            if (!inTrip && moving) {
                inTrip = true;
                current = new Segment();
                current.points.add(t);
                current.maxSpeed = Math.min(speed, MAX_PLAUSIBLE_SPEED);
            } else if (inTrip) {
                current.points.add(t);
                double spd = safe(t.getSpeed());
                if (spd <= MAX_PLAUSIBLE_SPEED) current.maxSpeed = Math.max(current.maxSpeed, spd);

                // arrêt
                if (spd < STOP_SPEED_KMH) {
                    if (!inStop) { inStop = true; stopStart = t.getTimestamp(); }
                } else {
                    if (inStop) {
                        long dur = minutesBetween(stopStart, t.getTimestamp());
                        if (dur >= STOP_MIN_MIN) current.stops++;
                        inStop = false; stopStart = null;
                    }
                }
            }
            prev = t;
        }
        if (inTrip && current != null) closeIfValid(current, res);
        return res;
    }

    private void closeIfValid(Segment s, List<Segment> out) {
        if (s == null || s.points.size() < 2) return;
        Telemetry a = s.points.get(0);
        Telemetry b = s.points.get(s.points.size()-1);

        long durMin = minutesBetween(a.getTimestamp(), b.getTimestamp());
        double distKm = totalDistanceKm(s.points);

        if (durMin >= 1 && distKm >= 0.05) { // filtre micro-trajets
            s.durationMinutes = durMin;
            s.distanceKm = distKm;
            out.add(s);
        }
    }

    // ---------- construction DTO ----------
    private TripDto buildFrontTripDto(Vehicle v, Segment s, LocalDate day, long seq) {
        Telemetry start = s.points.get(0);
        Telemetry end   = s.points.get(s.points.size()-1);

        double hours = s.durationMinutes / 60.0;
        double avg = hours > 0 ? (s.distanceKm / hours) : 0.0;

        // Polyline [lon,lat]
        List<List<Double>> route = s.points.stream()
                .map(p -> Arrays.asList(p.getLongitude(), p.getLatitude()))
                .collect(Collectors.toList());

        return TripDto.builder()
                .id(seq) // si tu as un id persistant, remplace
                .vehicleId(v.getRegistrationNumber())
                .date(day.toString())
                .startTime(formatHm(start.getTimestamp()))
                .endTime(formatHm(end.getTimestamp()))
                .startLocation(formatLatLng(start.getLatitude(), start.getLongitude())) // remplace par reverse geocoding si dispo
                .endLocation(formatLatLng(end.getLatitude(), end.getLongitude()))
                .distance(round2(s.distanceKm))
                .duration(formatDuration(s.durationMinutes))
                .maxSpeed(round1(s.maxSpeed))
                .avgSpeed(round1(avg))
                .fuelConsumption(null) // à calculer si tu dérives depuis fuelLevel
                .stops(s.stops)
                .route(route)
                .build();
    }

    // ---------- utils ----------
    private static class Segment {
        List<Telemetry> points = new ArrayList<>();
        long durationMinutes;
        double distanceKm;
        double maxSpeed;
        int stops;
    }

    private static double totalDistanceKm(List<Telemetry> pts) {
        if (pts.size() < 2) return 0d;
        double sum = 0d;
        Telemetry prev = pts.get(0);
        for (int i = 1; i < pts.size(); i++) {
            Telemetry cur = pts.get(i);
            double d;
            if (prev.getOdometer()!=null && cur.getOdometer()!=null && cur.getOdometer()>=prev.getOdometer()) {
                d = (cur.getOdometer() - prev.getOdometer()); // si odomètre en km
            } else {
                d = haversineKm(prev.getLatitude(), prev.getLongitude(), cur.getLatitude(), cur.getLongitude());
            }
            sum += d;
            prev = cur;
        }
        return sum;
    }

    private static double haversineKm(double lat1, double lon1, double lat2, double lon2) {
        double R = 6371.0088;
        double dLat = Math.toRadians(lat2 - lat1);
        double dLon = Math.toRadians(lon2 - lon1);
        double a = Math.sin(dLat/2)*Math.sin(dLat/2) +
                Math.cos(Math.toRadians(lat1))*Math.cos(Math.toRadians(lat2)) *
                        Math.sin(dLon/2)*Math.sin(dLon/2);
        double c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
        return R*c;
    }

    private static long minutesBetween(LocalDateTime a, LocalDateTime b) {
        return Duration.between(a, b).toMinutes();
    }

    private static double safe(Double v) { return v == null ? 0d : v; }

    private static String formatHm(LocalDateTime ts) {
        return ts.toLocalTime().toString().substring(0,5); // "HH:mm"
    }

    private static String formatLatLng(Double lat, Double lon) {
        return String.format(Locale.US, "%.5f, %.5f", lat, lon);
    }

    private static String formatDuration(long minutes) {
        long h = minutes / 60;
        long m = minutes % 60;
        if (h == 0) return m + "min";
        if (m == 0) return h + "h";
        return h + "h " + m + "min";
    }

    private static double round1(double v) { return Math.round(v*10.0)/10.0; }
    private static double round2(double v) { return Math.round(v*100.0)/100.0; }
}
