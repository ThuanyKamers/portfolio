// Partes do currículo que não existem nas traduções do site.
// Sem telefone e sem referências: o PDF é público.
export const CONTACT = {
  email: 'thuanykamers@hotmail.com',
  portfolio: 'https://thuanykamers.github.io/portfolio/',
  linkedin: 'https://www.linkedin.com/in/thuanypaulakamers/',
  github: 'https://github.com/ThuanyKamers',
};

export const LABELS = {
  en: {
    cv: 'CV', location: 'Germany', profile: 'Profile', itExperience: 'IT experience', education: 'Education',
    skills: 'Skills', projects: 'Selected projects', view: 'link', award: 'Award', certificates: 'Recent certificates',
    languages: 'Languages', otherExperience: 'Other experience', florianopolis: 'Florianópolis, Brazil',
    onRequest: 'Phone number, references and full certificate list available on request.',
  },
  de: {
    cv: 'Lebenslauf', location: 'Deutschland', profile: 'Profil', itExperience: 'IT-Berufserfahrung', education: 'Ausbildung',
    skills: 'Kenntnisse', projects: 'Ausgewählte Projekte', view: 'Link', award: 'Auszeichnung', certificates: 'Aktuelle Zertifikate',
    languages: 'Sprachen', otherExperience: 'Weitere Berufserfahrung', florianopolis: 'Florianópolis, Brasilien',
    onRequest: 'Telefonnummer, Referenzen und vollständige Zertifikatsliste auf Anfrage.',
  },
};

export const EDUCATION = {
  en: {
    degree: "Bachelor's in Information Systems", school: 'Universidade do Sul de Santa Catarina (Unisul) · Palhoça, Brazil',
    period: 'Aug 2022 - Jul 2026', note: 'Final grade 9.1 / 10 · EQF level 6',
  },
  de: {
    degree: 'Bachelor in Informationssystemen', school: 'Universidade do Sul de Santa Catarina (Unisul) · Palhoça, Brasilien',
    period: 'Aug 2022 - Jul 2026', note: 'Abschlussnote 9,1 / 10 · EQR-Niveau 6',
  },
};

const dev = 'HTML, CSS, JavaScript, TypeScript, React, PHP, MySQL, Python, Node.js, Flutter';
const tools = 'Git, GitHub, Docker, XAMPP, Windows, Linux, OpenAI and Meta APIs';
const support = 'ServiceNow, Active Directory, Google Admin, SharePoint, Confluence, JD Edwards';
const security = 'SOC, SIEM, Splunk, alert triage, phishing analysis, OSINT (TryHackMe)';
export const SKILLS = {
  en: [['Development', dev], ['Tools and systems', tools], ['IT support', support], ['Security (studying)', security]],
  de: [['Entwicklung', dev], ['Tools und Systeme', 'Git, GitHub, Docker, XAMPP, Windows, Linux, OpenAI- und Meta-APIs'], ['IT-Support', support], ['Sicherheit (in Ausbildung)', security]],
};

// Posições em projects.list (mesma ordem em todos os idiomas)
export const PROJECTS = [0, 1, 3, 4];

export const CERTIFICATES = [
  ['Cyber Job Simulation', 'Deloitte · Forage', '11/2026'],
  ['Cybersecurity Fundamentals', 'IBM SkillsBuild', '10/2026'],
  ['Cybersecurity Job Simulation', 'Mastercard · Forage', '10/2026'],
  ['Recognizing Hallucinations, Inaccuracies, and Bias in AI', 'Codecademy', '09/2026'],
  ['Introduction to AWS Management Console', 'AWS', '11/2025'],
  ['AI-900 Azure AI Fundamentals', 'Fundação Bradesco · Microsoft', '02/2025'],
];

export const OTHER_JOBS = {
  en: [
    ['Sortation Associate', 'Amazon, Euskirchen and Aachen (DE)', '2025 - today'],
    ['Line Operator', 'Hanon Systems and FIT, Palmela (PT)', '2023 - 2024'],
    ['Waitress, 5-star hotel', 'Talenter, Lisbon (PT)', '2023 - 2024'],
    ['Store Manager', 'Cacau Show, São José (BR)', '2022 - 2023'],
    ['Customer Service Representative', 'Flex Contact Center (BR)', '2020 - 2022'],
    ['English Teacher', 'CAIC, Palhoça (BR)', '2018'],
  ],
  de: [
    ['Sortation Associate', 'Amazon, Euskirchen und Aachen (DE)', '2025 - heute'],
    ['Linienoperatorin', 'Hanon Systems und FIT, Palmela (PT)', '2023 - 2024'],
    ['Kellnerin, 5-Sterne-Hotel', 'Talenter, Lissabon (PT)', '2023 - 2024'],
    ['Filialleiterin', 'Cacau Show, São José (BR)', '2022 - 2023'],
    ['Kundendienstmitarbeiterin', 'Flex Contact Center (BR)', '2020 - 2022'],
    ['Englischlehrerin', 'CAIC, Palhoça (BR)', '2018'],
  ],
};
