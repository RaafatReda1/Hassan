-- WARNING: This schema is for context only and is not meant to be run.
-- Table order and constraints may not be valid for execution.

CREATE TABLE public.Articles (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  title text,
  content text,
  imgs_url jsonb,
  cat_id bigint,
  status text,
  is_published boolean,
  is_edited jsonb,
  seo_title text,
  seo_description text,
  edit_metadata jsonb,
  previewed_publish_date timestamp with time zone,
  CONSTRAINT Articles_pkey PRIMARY KEY (id),
  CONSTRAINT Articles_cat_id_fkey FOREIGN KEY (cat_id) REFERENCES public.Categories(id)
);
CREATE TABLE public.Categories (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  name text,
  slug text,
  parent_id smallint,
  CONSTRAINT Categories_pkey PRIMARY KEY (id)
);
CREATE TABLE public.Admins (
  id uuid NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  name text,
  phone numeric,
  email character varying,
  CONSTRAINT Admins_pkey PRIMARY KEY (id),
  CONSTRAINT Admins_id_fkey FOREIGN KEY (id) REFERENCES auth.users(id)
);
CREATE TABLE public.Profile (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  name text NOT NULL DEFAULT 'حسن الفرحات الجنيدي'::text,
  profession text NOT NULL DEFAULT 'الأمين العام لرئاسة الإمارة الجنيدية في العراق'::text,
  bio text NOT NULL DEFAULT 'الأمين العام لرئاسة الإمارة الجنيدية في العراق، مواليد 1991 البغدادية.'::text,
  img_url text NOT NULL DEFAULT 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80'::text,
  location text DEFAULT 'العراق - البغدادية'::text,
  birth_year integer DEFAULT 1991,
  credentials jsonb NOT NULL DEFAULT '[{"label": "سنة الميلاد", "value": "1991"}, {"label": "المنطقة", "value": "العراق - البغدادية"}, {"label": "المقام العشائري", "value": "الأمانة العامة"}, {"label": "الديوان", "value": "رئاسة الإمارة الجنيدية"}]'::jsonb,
  actions jsonb NOT NULL DEFAULT '[{"href": "/clan", "label": "ديوان رئاسة الإمارة", "variant": "primary"}, {"href": "/profile", "label": "السيرة والمسيرة", "variant": "secondary"}]'::jsonb,
  links jsonb DEFAULT '{"facebook": "https://facebook.com"}'::jsonb,
  CONSTRAINT Profile_pkey PRIMARY KEY (id)
);
CREATE TABLE public.media_assets (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  file_name text NOT NULL,
  bucket_id text NOT NULL DEFAULT 'website-media'::text,
  storage_path text NOT NULL UNIQUE,
  file_type text NOT NULL,
  mime_type text,
  file_size bigint CHECK (file_size IS NULL OR file_size >= 0),
  alt_text text,
  width integer,
  height integer,
  is_public boolean NOT NULL DEFAULT true,
  uploaded_by uuid,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT media_assets_pkey PRIMARY KEY (id),
  CONSTRAINT media_assets_uploaded_by_fkey FOREIGN KEY (uploaded_by) REFERENCES auth.users(id)
);
CREATE TABLE public.site_settings (
  id smallint NOT NULL DEFAULT 1 CHECK (id = 1),
  site_name text,
  logo_asset_id bigint,
  favicon_asset_id bigint,
  primary_color text DEFAULT '#006B4F'::text,
  secondary_color text DEFAULT '#D4AF37'::text,
  font_family text DEFAULT 'Tajawal'::text,
  theme jsonb NOT NULL DEFAULT '{}'::jsonb,
  social_links jsonb NOT NULL DEFAULT '{}'::jsonb,
  contact_info jsonb NOT NULL DEFAULT '{}'::jsonb,
  footer_content jsonb NOT NULL DEFAULT '{}'::jsonb,
  default_seo jsonb NOT NULL DEFAULT '{}'::jsonb,
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT site_settings_pkey PRIMARY KEY (id),
  CONSTRAINT site_settings_logo_asset_id_fkey FOREIGN KEY (logo_asset_id) REFERENCES public.media_assets(id),
  CONSTRAINT site_settings_favicon_asset_id_fkey FOREIGN KEY (favicon_asset_id) REFERENCES public.media_assets(id)
);
CREATE TABLE public.pages (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  status text NOT NULL DEFAULT 'draft'::text CHECK (status = ANY (ARRAY['draft'::text, 'published'::text])),
  is_homepage boolean NOT NULL DEFAULT false,
  seo_title text,
  seo_description text,
  og_image_asset_id bigint,
  canonical_url text,
  no_index boolean NOT NULL DEFAULT false,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT pages_pkey PRIMARY KEY (id),
  CONSTRAINT pages_og_image_asset_id_fkey FOREIGN KEY (og_image_asset_id) REFERENCES public.media_assets(id)
);
CREATE TABLE public.page_sections (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  page_id bigint NOT NULL,
  section_type text NOT NULL,
  title text,
  content jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(content) = 'object'::text),
  styles jsonb NOT NULL DEFAULT '{}'::jsonb CHECK (jsonb_typeof(styles) = 'object'::text),
  sort_order integer NOT NULL DEFAULT 0,
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT page_sections_pkey PRIMARY KEY (id),
  CONSTRAINT page_sections_page_id_fkey FOREIGN KEY (page_id) REFERENCES public.pages(id)
);
CREATE TABLE public.navigation_items (
  id bigint GENERATED ALWAYS AS IDENTITY NOT NULL,
  label text NOT NULL,
  href text,
  page_id bigint,
  location text NOT NULL DEFAULT 'header'::text CHECK (location = ANY (ARRAY['header'::text, 'footer'::text])),
  parent_id bigint,
  icon text,
  sort_order integer NOT NULL DEFAULT 0,
  target text NOT NULL DEFAULT '_self'::text CHECK (target = ANY (ARRAY['_self'::text, '_blank'::text])),
  is_visible boolean NOT NULL DEFAULT true,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  updated_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT navigation_items_pkey PRIMARY KEY (id),
  CONSTRAINT navigation_items_page_id_fkey FOREIGN KEY (page_id) REFERENCES public.pages(id),
  CONSTRAINT navigation_items_parent_id_fkey FOREIGN KEY (parent_id) REFERENCES public.navigation_items(id)
);