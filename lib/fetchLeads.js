import { supabase } from "./supabase";

const BUCKET = "lead-documents";

export const LEAD_TABLES = [
  { key: "hmo_business", label: "HMO Business", table: "hmo_business_leads" },
  { key: "hmo_personal", label: "HMO Personal", table: "hmo_personal_leads" },
  { key: "mutual_fund", label: "Life / Mutual Fund", table: "life_mutual_funds_leads" },
  { key: "fire", label: "Fire", table: "fire_insurance_leads" },
  { key: "motorcar", label: "Motorcar", table: "motorcar_insurance_leads" },
  { key: "travel", label: "Travel", table: "travel_insurance_leads" },
  { key: "personal_accident", label: "Personal Accident", table: "personal_accident_leads" },
  { key: "marine", label: "Marine", table: "marine_insurance_leads" },
  { key: "bonds_surety", label: "Bonds & Surety", table: "bonds_surety_leads" },
  { key: "engineering", label: "Engineering", table: "engineering_insurance_leads" },
  { key: "general_liability", label: "General Liability", table: "general_liablity_leads" },
  { key: "professional_indemnity", label: "Professional Indemnity", table: "professional_indemnity_leads" },
];

export async function fetchLeads(table) {
  const { data, error } = await supabase
    .from(table)
    .select("*")
    .order("created_at", { ascending: false });

  return { data: data ?? [], error };
}

export async function getFileUrl(path) {
  const { data, error } = await supabase.storage
    .from(BUCKET)
    .createSignedUrl(path, 60);

  return { url: data?.signedUrl ?? null, error };
}