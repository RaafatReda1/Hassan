export interface CMSPage {
  id: number;
  title: string;
  slug: string;
  status: "draft" | "published";
  is_homepage: boolean;
  seo_title?: string | null;
  seo_description?: string | null;
}

export interface CMSSection {
  id: number;
  page_id: number;
  section_type: string;
  title: string | null;
  content: Record<string, any>;
  styles?: Record<string, any>;
  sort_order: number;
  is_visible: boolean;
}

export interface SiteSettings {
  id: number;
  site_name: string;
  primary_color: string;
  secondary_color: string;
  social_links: Record<string, string>;
  contact_info: Record<string, string>;
  footer_content: Record<string, any>;
}

export interface MediaAsset {
  id: number;
  file_name: string;
  storage_path: string;
  file_type: string;
  file_size?: number | null;
  alt_text?: string | null;
  created_at?: string;
}

export interface NavItem {
  id: number;
  label: string;
  href: string;
  location: "header" | "footer";
  sort_order: number;
  is_visible: boolean;
}
