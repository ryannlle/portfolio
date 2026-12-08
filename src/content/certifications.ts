export type Certification = {
  title: string;
  issuer: string;
  issued: string;
  expires?: string;
  credentialUrl?: string;
};

export const certifications: Certification[] = [
  {
    title: "Google Cloud Data Analytics Certificate",
    issuer: "Google Cloud",
    issued: "March 2026",
    expires: "March 2029",
    credentialUrl:
      "https://www.credly.com/badges/31cd534e-9220-4e9e-a350-3b5e802a3584/public_url",
  },
  {
    title: "Google Cloud Computing Foundations Certificate",
    issuer: "Google",
    issued: "May 2026",
    credentialUrl:
      "https://www.credly.com/badges/16048188-0270-4df8-b753-6936b1b7a3f4",
  },
];
