import { Database, Server, Cloud, Code, Terminal, Award, BookOpen, Mail, Linkedin, Phone, MapPin } from 'lucide-react';

export const PERSONAL_INFO = {
  name: "Sahitya Mandapati",
  role: "Data Engineer",
  location: "Hyderabad, Telangana, India",
  email: "sahityamandapati@gmail.com",
  phone: "+91 85229 58679",
  linkedin: "https://linkedin.com/in/sahitya-mandapati-96465721b",
  summary: "Data Engineer with 8+ years of experience in Python and AWS, specializing in building, optimizing, and maintaining scalable data pipelines. Extensive experience in data transformation, migration, and processing of petabyte-scale datasets using robust and efficient solutions. Proficient in ETL/ELT workflows, data modeling, and cloud-based architectures to improve data performance and reliability."
};

export const SKILLS = [
  {
    category: "Technical Skills",
    icon: Code,
    items: ["Python", "SQL", "Data Engineering", "ETL/ELT Pipelines", "Data Modeling", "Data Warehousing", "Big Data Processing", "Cloud Data Architecture"]
  },
  {
    category: "Cloud & Data Platforms",
    icon: Cloud,
    items: ["AWS (Lambda, S3, Redshift, DataSync, API Gateway)", "Databricks", "Azure"]
  },
  {
    category: "Tools & Libraries",
    icon: Terminal,
    items: ["Pandas", "Docker", "Git", "Django", "PySpark", "Jenkins"]
  },
  {
    category: "Database Management",
    icon: Database,
    items: ["Amazon Redshift", "PostgreSQL", "DynamoDB", "Azure Blob Storage"]
  }
];

export const EXPERIENCE = [
  {
    company: "Accenture",
    role: "Data Engineering Specialist",
    period: "March 2022 - Present",
    location: "Hyderabad, IN",
    highlights: [
      "Designed and implemented scalable data pipelines using Python, AWS Lambda, and Azure, enabling processing and migration of petabyte-scale data.",
      "Built and deployed 24+ serverless workflows leveraging AWS Lambda, DynamoDB, API Gateway, and PySpark, improving ETL performance by 25%.",
      "Developed robust data integration pipelines using Python and REST APIs for seamless data ingestion into SAS and Databricks platforms."
    ]
  },
  {
    company: "Tata Consultancy Services",
    role: "System Engineer",
    period: "July 2017 - May 2021",
    location: "Hyderabad, IN",
    highlights: [
      "Designed and implemented system architectures across 4+ projects, improving team productivity by 25% through automation.",
      "Automated containerization workflows for 15+ applications using Docker and Jenkins, reducing deployment errors by 35%.",
      "Collaborated with cross-functional teams to design scalable system solutions and prototypes."
    ]
  }
];

export const PROJECTS = [
  {
    title: "Enterprise Data Extraction & Integration",
    company: "Accenture",
    description: "Lead a greenfield data engineering initiative, designing and deploying a high-volume data ingestion framework using Python, PySpark, SAS, and AWS Lambda.",
    tech: ["Python", "PySpark", "AWS Lambda", "Oracle DB", "S3", "Databricks"],
    impact: "Reduced end-to-end processing time by 40% while ensuring zero data loss."
  },
  {
    title: "Scalable Data Validation & QA",
    company: "Accenture",
    description: "Engineered a serverless validation ecosystem with 24 AWS Lambda functions, automating client-specific data quality checks.",
    tech: ["AWS Lambda", "DynamoDB", "EFS", "CloudWatch"],
    impact: "Reduced manual validation efforts by 60% and achieved 99.9% uptime."
  },
  {
    title: "Cloud Data Migration & ETL Modernization",
    company: "Accenture",
    description: "Designed and implemented end-to-end data migration pipelines to extract, transform, and load structured data from Excel into Azure Blob Storage.",
    tech: ["Python", "Pandas", "Azure Blob Storage", "ETL"],
    impact: "Ensured 100% data integrity and reduced manual effort by 30%."
  },
  {
    title: "Docker Registry Automation System",
    company: "TCS",
    description: "Engineered a scalable Docker image registry solution for a telecommunications client, automating end-to-end workflows.",
    tech: ["Docker", "Python", "Jenkins", "Artifactory"],
    impact: "Reduced manual effort by 40% and achieved 98% artifact delivery reliability."
  }
];

export const CERTIFICATIONS = [
  {
    title: "AWS Certified Developer - Associate",
    issuer: "Amazon Web Services",
    year: "2024"
  },
  {
    title: "Azure Fundamentals: AZ-900",
    issuer: "Microsoft",
    year: "2022"
  }
];

export const EDUCATION = {
  degree: "Bachelor of Technology",
  field: "Electronics and Communication Engineering",
  institution: "Pragati Engineering College",
  score: "8.2 CGPA",
  location: "Kakinada, IN",
  year: "2017"
};
