// A small machine-readable inventory is generated from the content model by verify.mjs.
// This file contains the remaining editorial decisions for the client handover.
export const contentReview = {
  audited: "2026-11-26",
  source: "https://www.jadlifoods.com/",
  items: [
    {
      source: "/Totapuri-Mango-Concentrate.php",
      issue:
        "Acidity is printed as 0.8 Min. – 0.10; the Additives row contains a Bostwick viscosity value. These ambiguous fields are omitted pending confirmation.",
    },
    {
      source: "/Tamarind-Concentrate.php",
      issue:
        "Narrative and table give inconsistent pH values, and acidity notation is ambiguous. These fields are omitted pending a current technical sheet.",
    },
    {
      source: "/Neelam%20Mango%20Concentrate.php",
      issue: "Flavour row incorrectly repeats a sieve specification; omitted.",
    },
    {
      source: "/Sindhura-Mango-Puree.php",
      issue: "Taste row refers to Neelam rather than Sindhura; omitted.",
    },
    {
      source: "/Totapuri-Mango-Pulp.php",
      issue:
        "Product page lists minimum 14 Brix; 2025 news lists minimum 16 Brix. Product page values retained, with current batch confirmation required.",
    },
    {
      source: "/certification.php",
      issue:
        "Original certificate scans retained as published documents. Their current validity and product/facility scope have not been independently verified.",
    },
    {
      source: "/about-jadlifoods.php",
      issue:
        "Older numerical claims (22 years, 450 customers, approximately 1000 farmers) conflict with newer news counts. Avoided presenting these as current statistics.",
    },
  ],
};
