"""Rebuild the owner-authorized CV using only supplied brief facts. Requires pymupdf."""
from pathlib import Path
import pymupdf

ROOT = Path(__file__).resolve().parents[1]
CSS = """
body {font-family: sans-serif; font-size: 10pt; color:#182732; line-height:1.4;}
h1 {font-size:27pt; margin:0 0 5pt; color:#0c2936;}
h2 {font-size:12pt; color:#09697b; border-bottom:1px solid #b6cbd1; padding-bottom:5pt; margin:20pt 0 9pt;}
h3 {font-size:10.5pt; margin:12pt 0 3pt;} p {margin:4pt 0 8pt;}
.role {font-size:12pt; color:#09697b;} .small {font-size:9pt; color:#425e6c;}
a {color:#09697b;text-decoration:none;} b {color:#132c38;}
"""
pages = ["""
<h1>Saif Eddine Harbaoui</h1>
<p class="role">Full Stack Developer &amp; Cybersecurity Engineering Student</p>
<p><b>Six-month PFE internship, 2027 · SOC / Blue Team / DevSecOps</b><br>Tunisia · Open to remote work</p>
<p class="small"><a href="mailto:harbaoui-saif29@outlook.com">harbaoui-saif29@outlook.com</a><br>
<a href="https://saif-port2026.vercel.app">saif-port2026.vercel.app</a> · <a href="https://github.com/saif-ha">github.com/saif-ha</a><br>
<a href="https://www.linkedin.com/in/harbaoui-saifeddine29/">linkedin.com/in/harbaoui-saifeddine29</a></p>
<h2>Profile</h2><p>Cybersecurity engineering student (SSIR) at TEK-UP University, Tunisia. Work spans HTTP attack detection, cloud security audits, secure development and full-stack products.</p>
<h2>Security projects</h2>
<h3>Mini-SIEM / SOC · Intelligent HTTP attack detection</h3><p>Nginx, Fluent Bit, OpenSearch and Docker. TF-IDF + Linear SVM on five attack families; F1 99.58% on HTTPParams (dataset evaluation). SHAP explainability and WAF mitigation with rollback in a lab.</p>
<h3>Blue Team Lab</h3><p>Suricata, Zeek, Wazuh and Splunk in a multi-VM VMware environment. Network and host detection, alert rules, and investigation of SSH, ICMP and scan events.</p>
<h3>LastVault · Secrets management &amp; DevSecOps</h3><p>AES-256-GCM, RSA, TOTP two-factor authentication, HMAC audit log, seven-stage GitLab CI/CD pipeline and Kubernetes deployment.</p>
<h3>SeaRescue · AWS security audit</h3><p>ISO 27001 / NIS2 reference frameworks. IAM, EC2, S3, RDS, CloudTrail and CloudWatch; ten tests (eight covered, two partial) and a remediation plan.</p>
<h2>Education</h2><p><b>TEK-UP University</b> · Engineering cycle in cybersecurity (SSIR), in progress.<br><b>Licence en sciences de l'informatique - Génie logiciel</b> · 2021-2024.</p>
""", """
<h1>Experience &amp; capabilities</h1><p class="small">Saif Eddine Harbaoui · PFE 2027</p>
<h2>Experience</h2>
<p><b>DXC Technology</b> · Software engineering intern · Jan-May 2024<br>
<b>BeeCoders</b> · Web development intern · Jul 2023<br>
<b>ZPA</b> · IT intern · Jul 2022<br>
<b>Freelance web developer</b> · Since 2022 · PHP, Laravel, JavaScript, MySQL</p>
<h2>Technical skills</h2>
<p><b>SOC &amp; detection:</b> OpenSearch, Fluent Bit, Wazuh, Suricata, Zeek, Splunk (lab), MITRE ATT&amp;CK, log analysis, Wireshark.</p>
<p><b>Offensive / defensive:</b> Nmap, OWASP ZAP, Burp Suite (basics), Nikto, sqlmap, OWASP Top 10, web vulnerabilities, RBAC.</p>
<p><b>Cloud &amp; DevSecOps:</b> AWS (IAM, EC2, S3, RDS, CloudTrail, CloudWatch), Docker, Kubernetes, GitLab CI/CD, Gitleaks, Trivy, SAST, SCA, DAST.</p>
<p><b>Networking &amp; systems:</b> Linux, Bash, TCP/IP, VPN, Zabbix, RADIUS, GNS3, VMware Workstation, monitoring and logging.</p>
<p><b>Development &amp; ML:</b> Python, FastAPI, JavaScript, TypeScript, Next.js, Express.js, PostgreSQL, Scikit-learn, TF-IDF, Linear SVM, Git.</p>
<h2>Full-stack projects</h2>
<p><b>Super-Control:</b> FastAPI, WebSocket, Angular.<br><b>KhedmaGo:</b> Flutter, Firebase.<br><b>Educational Management Platform:</b> Angular, FastAPI, PostgreSQL, JWT, RBAC.<br><b>E-commerce:</b> PHP, MySQL.</p>
<h2>Certifications</h2>
<p><b>ICCA - INE Certified Cloud Associate</b> · Awarded December 6, 2026 · ID 202964595.<br><a href="https://certs.ine.com/dfc59046-f3e4-4025-b749-8231226ac7c8">Verify with INE</a></p>
<p><b>OPSWAT Academy - Introduction to Critical Infrastructure Protection</b><br>Issued November 18, 2026 · Expires November 18, 2027.<br><a href="https://learn.opswatacademy.com/certificate/JA22_4fbzg">Verify with OPSWAT Academy</a></p>
<h2>Training</h2><p>LinkedIn Learning - Cybersecurity Foundations: GRC.<br>LinkedIn Learning - Foundations of Ansible (EX294 prep).</p>
"""]
doc = pymupdf.open()
for i, html in enumerate(pages):
    page = doc.new_page(width=595, height=842)
    page.draw_rect(pymupdf.Rect(0, 0, 595, 8), color=None, fill=(0.035, .41, .48))
    spare, scale = page.insert_htmlbox(pymupdf.Rect(42, 35, 553, 795), html, css=CSS)
    assert spare >= 0 and scale >= .98, (i, spare, scale)
    page.insert_text((42, 822), f"Saif Eddine Harbaoui | PFE 2027                                      {i+1} / 2", fontsize=8, color=(.3,.4,.45))
doc.set_metadata({"title":"CV_Saif_Harbaoui_PFE2027", "author":"Saif Eddine Harbaoui"})
doc.save(ROOT / "public/cv.pdf", garbage=4, deflate=True)
print("Created public/cv.pdf (2 pages)")
