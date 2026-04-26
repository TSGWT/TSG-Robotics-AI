-- RFQ leads table
CREATE TABLE public.rfq_leads (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL,
  company TEXT NOT NULL,
  country TEXT NOT NULL,
  category TEXT NOT NULL,
  quantity TEXT NOT NULL,
  target_price TEXT,
  message TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new',
  email_sent BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.rfq_leads ENABLE ROW LEVEL SECURITY;

-- Public can submit RFQs (lead capture form)
CREATE POLICY "Anyone can submit an RFQ"
ON public.rfq_leads
FOR INSERT
TO anon, authenticated
WITH CHECK (true);

-- Only authenticated users can view leads (admin/sales team)
CREATE POLICY "Authenticated users can view leads"
ON public.rfq_leads
FOR SELECT
TO authenticated
USING (true);

-- Timestamp trigger
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

CREATE TRIGGER update_rfq_leads_updated_at
BEFORE UPDATE ON public.rfq_leads
FOR EACH ROW
EXECUTE FUNCTION public.update_updated_at_column();

CREATE INDEX idx_rfq_leads_created_at ON public.rfq_leads(created_at DESC);
CREATE INDEX idx_rfq_leads_status ON public.rfq_leads(status);