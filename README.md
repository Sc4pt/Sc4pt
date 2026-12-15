## Logi Manuel Martínez

Cybersecurity analyst on the blue team, based in Santo Domingo, Dominican Republic. I protect endpoints, identities and email at work, and in the lab I practise forensics, malware analysis and reversing on the way to malware and vulnerability research.

**Portfolio:** [sc4pt.github.io/Sc4pt](https://sc4pt.github.io/Sc4pt/) (English and Spanish)

### Lab notes

| Lab | Area | What it covers |
|---|---|---|
| [Hunting a loader from a signed binary to its C2 with KQL](https://sc4pt.github.io/Sc4pt/#lab-threat-hunt-kql) | Threat hunting | KQL over EDR, Sysmon and Zeek, timeline, regsvr32 and mshta proxy execution, registry-stored code, encoded PowerShell, C2 URI patterns, defanged IOCs, detection rule |
| [Tracing an intrusion from a macro document to cloud exfiltration](https://sc4pt.github.io/Sc4pt/#lab-macro-to-cloud-intrusion) | DFIR | olevba, Sysmon, PECmd, Registry Explorer, Volatility 3, Wireshark, Splunk, CloudTrail |
| [Reading what a C2 beacon hides in its cookies](https://sc4pt.github.io/Sc4pt/#lab-beacon-cookies) | Malware traffic | URL-safe Base64, RSA block sizes, CyberChef, hashing pitfalls |
| [Following an SSH intrusion through auth.log](https://sc4pt.github.io/Sc4pt/#lab-linux-ssh-authlog) | Linux logs | sshd PIDs, logind sessions, UID 0 backdoor accounts, ISO 8601 |
| [An isolated lab for malware analysis and reversing](https://sc4pt.github.io/Sc4pt/#lab-malware-lab-remnux) | Home lab | REMnux, VMware, ufw egress filtering, Ghidra, REA |

Indicators are defanged, and lab names and answer keys from training platforms stay out. Each note shows the method, the queries and what I found.

### Currently
- Preparing the CCDL1 certification with blue team labs on [CyberDefenders](https://cyberdefenders.org/p/Sn4w/)
- Practising reversing with crackmes in Ghidra and REA
- Building a static blog for longer writeups

### Tools
- **Detection:** Splunk (SPL), Elastic, Wazuh, Sysmon, MITRE ATT&CK
- **Forensics:** Volatility 3, Autopsy, PECmd, Registry Explorer, Timeline Explorer, olevba, oledump, CyberChef, Wireshark, tshark
- **Malware and reversing:** REMnux, Ghidra, REA, INetSim
- **Endpoint and identity:** SentinelOne XDR, Microsoft Intune, Entra ID, Active Directory, Defender for Office 365
- **Network:** FortiGate, FortiAnalyzer, VPN, TCP/IP, DNS, DHCP
- **Scripting and frameworks:** PowerShell, Python (basic), NIST CSF 2.0, CIS Controls v8.1, ISO/IEC 27001

### Certifications
ISC² Certified in Cybersecurity (2023), Fortinet NSE: Security Awareness (2023), Cisco IT Essentials (2022), CCDL1 in progress.

**Contact:** logimanuelmartinez@gmail.com
