ALTER TABLE public.heat_pump_history ADD COLUMN shelly_outdoor_temp numeric, ADD COLUMN shelly_measured_at timestamptz;
CREATE OR REPLACE FUNCTION public.heat_pump_chart_history(p_device_id integer, p_start timestamptz, p_hourly boolean)
RETURNS TABLE(room_temperature numeric, set_temperature numeric, outdoor_temperature numeric, actual_outdoor_temp numeric, shelly_outdoor_temp numeric, shelly_measured_at timestamptz, operating_state text, recorded_at timestamptz, fan_speed integer, power boolean)
LANGUAGE sql STABLE SECURITY INVOKER SET search_path = public AS $$
 SELECT h.room_temperature, h.set_temperature, h.outdoor_temperature, h.actual_outdoor_temp, h.shelly_outdoor_temp, h.shelly_measured_at, h.operating_state, h.recorded_at, h.fan_speed, h.power
 FROM public.heat_pump_history h WHERE NOT p_hourly AND h.device_id = p_device_id AND h.recorded_at >= p_start
 UNION ALL
 SELECT avg(h.room_temperature), avg(h.set_temperature), avg(h.outdoor_temperature), avg(h.actual_outdoor_temp), avg(h.shelly_outdoor_temp), max(h.shelly_measured_at), CASE WHEN bool_or(h.operating_state = 'DEFROST') THEN 'DEFROST' ELSE (array_agg(h.operating_state ORDER BY h.recorded_at, h.id))[1] END, date_trunc('hour', h.recorded_at), 0, true
 FROM public.heat_pump_history h WHERE p_hourly AND h.device_id = p_device_id AND h.recorded_at >= p_start GROUP BY date_trunc('hour', h.recorded_at)
 ORDER BY recorded_at;
$$;
REVOKE ALL ON FUNCTION public.heat_pump_chart_history(integer, timestamptz, boolean) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.heat_pump_chart_history(integer, timestamptz, boolean) TO service_role;