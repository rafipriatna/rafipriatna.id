import type { Metadata, Site, Socials, WorkExperience, Education, Skills, Certifications } from "@types";
import oscpLogo from "@assets/certifications/oscp.png";
import cpsaLogo from "@assets/certifications/cpsa.png";
import crtLogo from "@assets/certifications/crt.png";

export const SITE: Site = {
  TITLE: "RafiPriatna.ID",
  DESCRIPTION:
    "Catatan Rafi Priatna tentang web security, application security, dan programming. Ditulis dari pekerjaan, lab, dan hal yang saya pelajari.",
  TAGLINE: "Lifelong Learner",
  DOMAIN: "rafipriatna.id",
};

export const HOME: Metadata = {
  TITLE: "Security & Code Notes",
  DESCRIPTION:
    "Catatan Rafi Priatna tentang web security, application security, penetration testing, dan programming.",
};

export const BLOG: Metadata = {
  TITLE: "Artikel",
  DESCRIPTION:
    "Tutorial dan catatan teknis: Linux, server, web, programming, dan dasar security.",
};

export const WRITEUPS: Metadata = {
  TITLE: "Writeups",
  DESCRIPTION:
    "Penyelesaian soal CTF, mesin HackTheBox, dan analisis kerentanan dari lab serta kasus nyata.",
};

export const NOTES: Metadata = {
  TITLE: "Notes",
  DESCRIPTION:
    "Review tahunan, perjalanan menuju OSCP, refleksi, dan catatan di luar terminal.",
};

export const SOCIALS: Socials = [
  {
    NAME: "X",
    HREF: "https://twitter.com/rafipriatna",
  },
  {
    NAME: "GitHub",
    HREF: "https://github.com/rafipriatna",
  },
  {
    NAME: "LinkedIn",
    HREF: "https://www.linkedin.com/in/rafipriatna",
  },
];

export const CERTIFICATIONS: Certifications = [
  {
    name: "OSCP",
    fullName: "Offensive Security Certified Professional",
    issuer: "Offensive Security",
    year: "2024",
    logo: oscpLogo,
    url: "https://www.offsec.com/courses/pen-200/",
  },
  {
    name: "CPSA",
    fullName: "CREST Practitioner Security Analyst",
    issuer: "CREST",
    year: "2024-2029",
    logo: cpsaLogo,
  },
  {
    name: "CRT",
    fullName: "CREST Registered Tester",
    issuer: "CREST",
    year: "2024-2029",
    logo: crtLogo,
  },
];

export const WORK_EXPERIENCE: WorkExperience = [
  {
    role: "Application Security Engineer",
    company: "Private",
    period: "2026–Present",
    description:
      "Mengamankan aplikasi dan infrastruktur perusahaan lewat code review, security assessment, dan praktik aman dalam pengembangan.",
    highlights: [],
  },
  {
    role: "Cyber Security Consultant I",
    company: "PT. Spentera",
    period: "2024-2026",
    description:
      "Menangani penetration testing dan konsultasi keamanan untuk klien enterprise.",
    highlights: [
      "Penetration testing web, mobile, API, dan infrastruktur.",
      "Menulis temuan dan mendampingi perbaikan bersama tim klien.",
      "Terlibat dalam proyek red team dan security review.",
      "Mendapat sertifikasi CPSA & CRT selama periode ini.",
    ],
  },
  {
    role: "Junior Penetration Tester",
    company: "PT. Spentera",
    period: "2022–2024",
    description:
      "Memulai karier offensive security dengan fokus pada web, API, infrastruktur, dan mobile.",
    highlights: [
      "Uji penetrasi web application, API, infrastruktur, dan mobile.",
      "Dokumentasi temuan beserta rekomendasi remediasi.",
      "Lulus OSCP pada Januari 2024.",
    ],
  },
];

export const EDUCATION: Education = [
  {
    degree: "S1 Sistem Informasi",
    institution: "Universitas Gunadarma",
    period: "2018-2022",
    description:
      "Fokus pada pengembangan perangkat lunak dan keamanan informasi. Aktif di organisasi IT dan keamanan kampus.",
  },
];

export const SKILLS: Skills = [
  {
    title: "Security",
    items: ["Penetration Testing", "Web/Mobile/API Security", "OWASP", "Red Team"],
  },
  {
    title: "Tools & Tech",
    items: ["Linux", "Docker", "Python", "Bash", "Git", "NMAP", "Wireshark", "Metasploit", "Burp Suite", "Kali Linux"],
  },
];
