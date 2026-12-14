export const site = {
  name: "Aditya Atyam",
  url: "https://aty.am",
  email: "a@aty.am",
};

export const socials = [
  { name: "email", url: `mailto:${site.email}`, username: site.email },
  { name: "github", url: "https://github.com/4tyam", username: "4tyam" },
  { name: "linkedin", url: "https://linkedin.com/in/atyam", username: "atyam" },
  { name: "instagram", url: "https://instagram.com/4tyam", username: "4tyam" },
] as const;

