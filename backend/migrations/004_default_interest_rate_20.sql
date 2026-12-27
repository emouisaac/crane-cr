ALTER TABLE loan_applications
ALTER COLUMN interest_rate SET DEFAULT 20;

UPDATE app_settings
SET value = '20'::jsonb
WHERE key = 'defaultInterestRate'
  AND value = '17'::jsonb;
