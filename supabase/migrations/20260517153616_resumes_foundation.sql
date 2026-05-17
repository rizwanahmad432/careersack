-- Rollback Instructions (if needed):
-- DROP TABLE IF EXISTS public.resume_sections CASCADE;
-- DROP TABLE IF EXISTS public.resumes CASCADE;
-- DROP TABLE IF EXISTS public.ai_usage CASCADE;

-- 1. Create resumes table
CREATE TABLE IF NOT EXISTS public.resumes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    title TEXT NOT NULL DEFAULT 'Untitled Resume',
    template TEXT NOT NULL DEFAULT 'classic' CHECK (template IN ('classic','modern','minimal','creative','academic')),
    full_name TEXT,
    professional_title TEXT,
    email TEXT,
    phone TEXT,
    location TEXT,
    website TEXT,
    linkedin TEXT,
    github TEXT,
    summary TEXT CHECK (summary IS NULL OR char_length(summary) <= 1000),
    is_tailored BOOLEAN DEFAULT FALSE,
    parent_resume_id UUID REFERENCES public.resumes(id) ON DELETE SET NULL,
    deleted_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 2. Create resume_sections table
CREATE TABLE IF NOT EXISTS public.resume_sections (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    resume_id UUID NOT NULL REFERENCES public.resumes(id) ON DELETE CASCADE,
    section_type TEXT NOT NULL CHECK (section_type IN ('experience','education','skills','projects','certifications','languages','awards','publications')),
    display_order INTEGER NOT NULL DEFAULT 0,
    content JSONB NOT NULL DEFAULT '[]'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE (resume_id, section_type)
);

-- 3. Create ai_usage table
CREATE TABLE IF NOT EXISTS public.ai_usage (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
    task_type TEXT NOT NULL,
    provider TEXT NOT NULL,
    tokens_used INTEGER,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 4. Create Indexes
CREATE INDEX IF NOT EXISTS idx_resumes_user_id ON public.resumes(user_id) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_resumes_updated_at ON public.resumes(updated_at DESC) WHERE deleted_at IS NULL;
CREATE INDEX IF NOT EXISTS idx_resume_sections_resume_id ON public.resume_sections(resume_id);
CREATE INDEX IF NOT EXISTS idx_ai_usage_user_time ON public.ai_usage(user_id, created_at DESC);

-- 5. Add Triggers for updated_at
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS set_updated_at_resumes ON public.resumes;
CREATE TRIGGER set_updated_at_resumes
    BEFORE UPDATE ON public.resumes
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS set_updated_at_resume_sections ON public.resume_sections;
CREATE TRIGGER set_updated_at_resume_sections
    BEFORE UPDATE ON public.resume_sections
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- 6. Enable Row Level Security (RLS)
ALTER TABLE public.resumes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.resume_sections ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_usage ENABLE ROW LEVEL SECURITY;

-- 7. Define RLS Policies for resumes
DROP POLICY IF EXISTS "Users can view their own non-deleted resumes" ON public.resumes;
CREATE POLICY "Users can view their own non-deleted resumes"
    ON public.resumes FOR SELECT
    USING (auth.uid() = user_id AND deleted_at IS NULL);

DROP POLICY IF EXISTS "Users can insert their own resumes" ON public.resumes;
CREATE POLICY "Users can insert their own resumes"
    ON public.resumes FOR INSERT
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can update their own resumes" ON public.resumes;
CREATE POLICY "Users can update their own resumes"
    ON public.resumes FOR UPDATE
    USING (auth.uid() = user_id)
    WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "Users can delete their own resumes" ON public.resumes;
CREATE POLICY "Users can delete their own resumes"
    ON public.resumes FOR DELETE
    USING (auth.uid() = user_id);

-- 8. Define RLS Policies for resume_sections
DROP POLICY IF EXISTS "Users can view sections of their own non-deleted resumes" ON public.resume_sections;
CREATE POLICY "Users can view sections of their own non-deleted resumes"
    ON public.resume_sections FOR SELECT
    USING (EXISTS (
        SELECT 1 FROM public.resumes r
        WHERE r.id = resume_sections.resume_id
        AND r.user_id = auth.uid()
        AND r.deleted_at IS NULL
    ));

DROP POLICY IF EXISTS "Users can insert sections to their own resumes" ON public.resume_sections;
CREATE POLICY "Users can insert sections to their own resumes"
    ON public.resume_sections FOR INSERT
    WITH CHECK (EXISTS (
        SELECT 1 FROM public.resumes r
        WHERE r.id = resume_sections.resume_id
        AND r.user_id = auth.uid()
        AND r.deleted_at IS NULL
    ));

DROP POLICY IF EXISTS "Users can update sections of their own resumes" ON public.resume_sections;
CREATE POLICY "Users can update sections of their own resumes"
    ON public.resume_sections FOR UPDATE
    USING (EXISTS (
        SELECT 1 FROM public.resumes r
        WHERE r.id = resume_sections.resume_id
        AND r.user_id = auth.uid()
        AND r.deleted_at IS NULL
    ))
    WITH CHECK (EXISTS (
        SELECT 1 FROM public.resumes r
        WHERE r.id = resume_sections.resume_id
        AND r.user_id = auth.uid()
        AND r.deleted_at IS NULL
    ));

DROP POLICY IF EXISTS "Users can delete sections of their own resumes" ON public.resume_sections;
CREATE POLICY "Users can delete sections of their own resumes"
    ON public.resume_sections FOR DELETE
    USING (EXISTS (
        SELECT 1 FROM public.resumes r
        WHERE r.id = resume_sections.resume_id
        AND r.user_id = auth.uid()
        AND r.deleted_at IS NULL
    ));

-- 9. Define RLS Policies for ai_usage
DROP POLICY IF EXISTS "Users can view their own AI usage" ON public.ai_usage;
CREATE POLICY "Users can view their own AI usage"
    ON public.ai_usage FOR SELECT
    USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "No direct inserts to AI usage by users" ON public.ai_usage;
CREATE POLICY "No direct inserts to AI usage by users"
    ON public.ai_usage FOR INSERT
    WITH CHECK (false);

DROP POLICY IF EXISTS "No direct updates to AI usage by users" ON public.ai_usage;
CREATE POLICY "No direct updates to AI usage by users"
    ON public.ai_usage FOR UPDATE
    USING (false)
    WITH CHECK (false);

DROP POLICY IF EXISTS "No direct deletes to AI usage by users" ON public.ai_usage;
CREATE POLICY "No direct deletes to AI usage by users"
    ON public.ai_usage FOR DELETE
    USING (false);
