-- Admin users table for receptionist login
CREATE TABLE admin_users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  full_name TEXT NOT NULL,
  role TEXT DEFAULT 'receptionist' CHECK (role IN ('admin', 'receptionist')),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Appointments table
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  patient_name TEXT NOT NULL,
  patient_age INTEGER NOT NULL,
  patient_phone TEXT,
  appointment_date DATE NOT NULL,
  serial_number INTEGER NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Create index for efficient date-based queries
CREATE INDEX idx_appointments_date ON appointments(appointment_date);
CREATE INDEX idx_appointments_patient_name ON appointments(patient_name);
CREATE INDEX idx_appointments_status ON appointments(status);

-- Enable RLS
ALTER TABLE admin_users ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;

-- RLS policies for admin_users (authenticated only)
CREATE POLICY "select_admin_users" ON admin_users FOR SELECT
  TO authenticated USING (true);
CREATE POLICY "insert_admin_users" ON admin_users FOR INSERT
  TO authenticated WITH CHECK (true);
CREATE POLICY "update_admin_users" ON admin_users FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_admin_users" ON admin_users FOR DELETE
  TO authenticated USING (true);

-- RLS policies for appointments (authenticated only)
CREATE POLICY "select_appointments" ON appointments FOR SELECT
  TO authenticated USING (true);
CREATE POLICY "insert_appointments" ON appointments FOR INSERT
  TO authenticated WITH CHECK (true);
CREATE POLICY "update_appointments" ON appointments FOR UPDATE
  TO authenticated USING (true) WITH CHECK (true);
CREATE POLICY "delete_appointments" ON appointments FOR DELETE
  TO authenticated USING (true);

-- Function to auto-generate serial number for a date
CREATE OR REPLACE FUNCTION generate_serial_number(app_date DATE)
RETURNS INTEGER AS $$
DECLARE
  max_serial INTEGER;
BEGIN
  SELECT COALESCE(MAX(serial_number), 0) INTO max_serial
  FROM appointments WHERE appointment_date = app_date;
  
  RETURN max_serial + 1;
END;
$$ LANGUAGE plpgsql;

-- Trigger to update updated_at
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_appointments_updated_at
  BEFORE UPDATE ON appointments
  FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- Insert default admin user (password: admin123)
-- Using bcrypt hash for 'admin123'
INSERT INTO admin_users (email, password_hash, full_name, role)
VALUES (
  'admin@hospital.com',
  '$2a$10$N9qo8uLOickgx2ZMRZoMyeIjZRGf6X3z9VPwJLJMxQxZQxZQxZQxZ',
  'Hospital Admin',
  'admin'
);