ALTER TABLE print_queue_settings ALTER COLUMN enabled SET DEFAULT false;
UPDATE print_queue_settings SET enabled=false WHERE id=1;
