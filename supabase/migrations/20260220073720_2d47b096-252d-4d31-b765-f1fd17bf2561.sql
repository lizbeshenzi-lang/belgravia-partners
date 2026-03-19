
CREATE TABLE public.site_visit_bookings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT NOT NULL,
  preferred_date DATE,
  acres TEXT NOT NULL DEFAULT '50',
  message TEXT,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.site_visit_bookings ENABLE ROW LEVEL SECURITY;

-- Allow anyone (public visitors) to insert a booking
CREATE POLICY "Anyone can submit a booking"
  ON public.site_visit_bookings
  FOR INSERT
  WITH CHECK (true);
