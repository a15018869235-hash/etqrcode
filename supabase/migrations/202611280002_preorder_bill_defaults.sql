BEGIN;

-- Guest orders use slots 1–10 and preorders use slots 11–20.
ALTER TABLE ordering.bills
  DROP CONSTRAINT IF EXISTS bills_table_no_check,
  ADD CONSTRAINT bills_table_no_check CHECK (table_no BETWEEN 1 AND 20),
  ALTER COLUMN serial SET DEFAULT nextval('ordering.ticket_serial'::regclass);

COMMIT;
