ALTER TABLE public.heat_pump_settings
  ADD COLUMN vane_auto_recovery boolean NOT NULL DEFAULT false,
  ADD COLUMN vane_vertical_default integer,
  ADD COLUMN vane_horizontal_default integer,
  ADD COLUMN vane_recovery_delay_minutes integer NOT NULL DEFAULT 60,
  ADD COLUMN pending_vane_recovery_at timestamptz,
  ADD COLUMN last_vane_reset_at timestamptz,
  ADD COLUMN vane_recovery_error text,
  ADD CONSTRAINT heat_pump_vane_vertical_valid CHECK (vane_vertical_default IN (0,1,2,3,4,5,7)),
  ADD CONSTRAINT heat_pump_vane_horizontal_valid CHECK (vane_horizontal_default IN (0,1,2,3,4,5,8,12)),
  ADD CONSTRAINT heat_pump_vane_delay_valid CHECK (vane_recovery_delay_minutes BETWEEN 15 AND 180 AND vane_recovery_delay_minutes % 15 = 0),
  ADD CONSTRAINT heat_pump_vane_defaults_required CHECK (NOT vane_auto_recovery OR vane_vertical_default IS NOT NULL OR vane_horizontal_default IS NOT NULL);
GRANT ALL ON public.heat_pump_settings TO service_role;