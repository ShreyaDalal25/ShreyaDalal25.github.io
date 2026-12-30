export const me = {
  name: "Shreya Dalal",
  role: "Cloud & DevOps Engineer",
  intro: "1.5+ years in enterprise IT infrastructure, Azure administration, storage automation and identity management. Hands-on with Azure, AWS, Python and Linux, and currently building Terraform, Docker and CI/CD skills.",
  email: "shreyadalal255@gmail.com",
  linkedin: "https://www.linkedin.com/in/shreya-dalal-2785822aa/",
  github: "https://github.com/ShreyaDalal25",
  resume: "resume.pdf"
};

export const experience = [
  { role: "Post Graduate Trainee, IT", company: "TKIL Industries Pvt. Ltd.", dates: "May 2025 – Nov 2026",
    points: ["Administer Azure VMs, VNet, NSG and identity configuration.",
      "Automate storage reports with Python, PowerShell and NetApp ONTAP REST APIs.",
      "Manage access across Active Directory, Microsoft 365 and Entra ID, including MFA."] },
  { role: "Apprentice, Jr. Data Engineer Trainee", company: "64-SQUARE APEX LLP", dates: "Jul 2024 – Apr 2025",
    points: ["Developed Python and SQL scripts for data processing and database operations."] }
];

export const projects = [
  { title: "File Server to NetApp Migration",
    text: "Migrated enterprise file shares to NetApp and automated capacity and quota monitoring with Power BI dashboards.",
    tags: ["Python","PowerShell","ONTAP REST API","Power BI","SMB","NTFS ACLs"], link: me.github },
  { title: "AWS CloudOps Automation Suite",
    text: "Provisioned a VPC and EC2 web server with Terraform, added CloudWatch alarms with SNS email alerts, and automated reports with Boto3.",
    tags: ["Terraform","EC2","VPC","CloudWatch","SNS","IAM","Boto3"], link: me.github }
];

export const skills = {
  AWS: ["EC2","VPC","S3","IAM","RDS","EBS","Auto Scaling","ELB","CloudWatch","SNS"],
  Azure: ["Virtual Machines","VNet","NSG","Storage Accounts","Azure Monitor","Entra ID"],
  Automation: ["Python","Boto3","PowerShell","Bash","Linux","REST APIs"],
  "DevOps tools": ["Terraform","Docker","Kubernetes","Git","GitHub Actions","Power BI"],
  "Data and storage": ["MySQL","SQL","NetApp"]
};

export const certs = [{ name: "Cloud Engineer & DevOps Training", by: "Ethans Tech", year: "2026 – Present" }];

export const education = [
  { degree: "MCA, CGPA 8.60/10", college: "Dr. D. Y. Patil Institute of Management & Research", dates: "2023 – 2025" },
  { degree: "BCA, CGPA 8.30/10", college: "College of Management and Computer Science", dates: "2020 – 2023" }
];
