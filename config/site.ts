export const siteConfig = {
  name: "DocumentGuide India",
  shortName: "DocumentGuide",
  description:
    "Smart Government Document & Service Guidance Platform for Indian Citizens. Know what documents, steps, and fees you need before you go.",
  url: process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000",
  disclaimer:
    "DocumentGuide India is an independent citizen-guidance platform and is NOT affiliated with, authorized by, or an official portal of any government entity. Always verify final requirements, fees, and procedures on official government websites.",
  links: {
    github: "https://github.com",
    docs: "/about",
  },
  navItems: [
    { label: "Home", href: "/" },
    { label: "Services", href: "/services" },
    { label: "How It Works", href: "/#how-it-works" },
    { label: "About & Trust", href: "/about" },
  ],
  categories: [
    { id: "identity", label: "Identity & Citizenship", icon: "IdCard" },
    { id: "travel", label: "Travel & Passports", icon: "Plane" },
    { id: "transport", label: "Driving & Transport", icon: "Car" },
    { id: "certificates", label: "Civic Certificates", icon: "FileCheck" },
    { id: "elections", label: "Elections & Voting", icon: "Vote" },
  ],
};
