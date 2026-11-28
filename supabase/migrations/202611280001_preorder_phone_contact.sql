BEGIN;

ALTER TABLE ordering.preorders
  DROP CONSTRAINT IF EXISTS preorders_pickup_code_check,
  ADD CONSTRAINT preorders_pickup_code_check CHECK (
    pickup_code ~ '^[0-9]{3}$'
    OR (channel = 'phone' AND pickup_code ~ '^09[0-9]{8}$')
  );

COMMIT;
