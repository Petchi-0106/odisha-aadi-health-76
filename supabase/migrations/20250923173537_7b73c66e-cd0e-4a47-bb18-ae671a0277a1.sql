-- Create health_news table for health news and alerts
CREATE TABLE public.health_news (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  category TEXT DEFAULT 'general',
  priority TEXT DEFAULT 'normal',
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create outbreaks table for disease outbreak information
CREATE TABLE public.outbreaks (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  disease_name TEXT NOT NULL,
  district TEXT NOT NULL,
  reported_date TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  severity_level TEXT DEFAULT 'medium',
  cases_reported INTEGER DEFAULT 0,
  status TEXT DEFAULT 'active',
  description TEXT,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Create hospitals table for hospital directory
CREATE TABLE public.hospitals (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  hospital_type TEXT DEFAULT 'general',
  address TEXT,
  district TEXT,
  phone_number TEXT,
  emergency_number TEXT,
  latitude DECIMAL,
  longitude DECIMAL,
  services TEXT[],
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

-- Enable RLS on all tables
ALTER TABLE public.health_news ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.outbreaks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hospitals ENABLE ROW LEVEL SECURITY;

-- Create public read policies for all tables
CREATE POLICY "Public read access for health_news" 
ON public.health_news 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Public read access for outbreaks" 
ON public.outbreaks 
FOR SELECT 
USING (is_active = true);

CREATE POLICY "Public read access for hospitals" 
ON public.hospitals 
FOR SELECT 
USING (is_active = true);

-- Add triggers for automatic timestamp updates
CREATE TRIGGER update_health_news_updated_at
BEFORE UPDATE ON public.health_news
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_outbreaks_updated_at
BEFORE UPDATE ON public.outbreaks
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_hospitals_updated_at
BEFORE UPDATE ON public.hospitals
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

-- Insert sample data
INSERT INTO public.health_news (title, content, category, priority) VALUES
('COVID-19 Vaccination Drive', 'New vaccination centers opened in urban areas', 'vaccination', 'high'),
('Dengue Prevention Tips', 'Prevent dengue by eliminating stagnant water', 'prevention', 'medium'),
('Monsoon Health Advisory', 'Stay healthy during monsoon season', 'general', 'normal');

INSERT INTO public.outbreaks (disease_name, district, severity_level, cases_reported, description) VALUES
('Dengue', 'Mumbai', 'medium', 45, 'Dengue outbreak reported in Mumbai suburban areas'),
('Chikungunya', 'Pune', 'low', 12, 'Minor chikungunya cases in Pune district'),
('H1N1', 'Delhi', 'high', 89, 'H1N1 flu outbreak in Delhi region');

INSERT INTO public.hospitals (name, hospital_type, address, district, phone_number, emergency_number) VALUES
('City General Hospital', 'Government', '123 Main Street', 'Mumbai', '+91-22-1234-5678', '108'),
('Apollo Hospital', 'Private', '456 Park Avenue', 'Delhi', '+91-11-9876-5432', '102'),
('Fortis Healthcare', 'Private', '789 MG Road', 'Bangalore', '+91-80-5555-1234', '108');