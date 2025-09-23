-- Create vaccines table with proper schema for vaccination management
CREATE TABLE public.vaccines (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT,
  age_group TEXT NOT NULL,
  doses_required INTEGER DEFAULT 1,
  interval_days INTEGER,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE public.vaccines ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
CREATE POLICY "Public can view vaccines" 
ON public.vaccines 
FOR SELECT 
USING (is_active = true);

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_vaccines_updated_at
BEFORE UPDATE ON public.vaccines
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample vaccine data
INSERT INTO public.vaccines (name, description, age_group, doses_required, interval_days) VALUES
('BCG', 'Protects against tuberculosis', 'newborn', 1, NULL),
('Hepatitis B', 'Prevents Hepatitis B infection', 'newborn', 3, 30),
('OPV (0)', 'Oral Polio Vaccine - birth dose', 'newborn', 1, NULL),
('DPT-1', 'Diphtheria, Pertussis, Tetanus - first dose', 'infant', 3, 28),
('OPV-1', 'Oral Polio Vaccine - first dose', 'infant', 3, 28),
('Hepatitis B-1', 'Hepatitis B - first dose', 'infant', 2, 28),
('DPT-2', 'Diphtheria, Pertussis, Tetanus - second dose', 'infant', 1, NULL),
('OPV-2', 'Oral Polio Vaccine - second dose', 'infant', 1, NULL),
('MMR', 'Measles, Mumps, Rubella vaccine', 'infant', 2, 180),
('COVID-19', 'COVID-19 protection vaccine', 'adult', 2, 21),
('Tetanus', 'Tetanus protection (booster)', 'adult', 1, NULL),
('Hepatitis B Adult', 'Hepatitis B for adults', 'adult', 3, 30),
('Influenza', 'Annual flu vaccine', 'adult', 1, NULL);