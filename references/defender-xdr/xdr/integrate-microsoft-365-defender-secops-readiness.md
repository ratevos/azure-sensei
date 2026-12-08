# Step 2. Perform a SOC integration readiness assessment using the Zero Trust Framework - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/integrate-microsoft-365-defender-secops-readiness  
> Microsoft doc last updated: unknown


**Applies to:**

- Microsoft Defender XDR

To prepare for Microsoft Defender XDR adoption, organizations should assess readiness using a [Zero Trust approach](https://learn.microsoft.com/en-us/en-us/security/zero-trust/). Adoption can help you determine the requirements needed for deploying Microsoft Defender XDR using modern industry-leading practices, while evaluating Microsoft Defender XDR's capabilities against your environment.

The Zero Trust approach is based on a strong foundation of protections and includes key areas such as identity, endpoints (devices), data, apps, infrastructure, and networking. The Readiness Assessment team determines the areas where a foundational requirement for enabling Microsoft Defender XDR hasn't yet been met and what needs remediation.

The following list provides some examples of things that must be remediated in order for the SOC to fully optimize processes in the SOC:

- **Identity:** Legacy on-premises Active Directory Domain Services (AD DS) domains, no MFA plan, no inventory of privileged accounts, and others.
- **Endpoints (devices):** Large number of legacy operating systems, limited device inventory, and others.
- **Data and apps:** Lack of data governance standards, or no inventory of custom apps that won't integrate.
- **Infrastructure:** Large number of unsanctioned SaaS licenses, no container security, and others.
- **Networking:** Performance issues due to low bandwidth, flat network, wireless security issues, and others.

Use the guidance in [turning on Microsoft Defender XDR](https://learn.microsoft.com/en-us/defender-xdr/m365d-enable) to capture the baseline set of configuration requirements. Capturing the baseline configuration requirements helps determine remediation activities the SOC teams have to carry out to effectively develop use cases.

For next steps, see [Plan for Microsoft Defender XDR integration with your SOC catalog of services](https://learn.microsoft.com/en-us/defender-xdr/integrate-microsoft-365-defender-secops-services) and [Use Microsoft Defender XDR incident response in your SOC](https://learn.microsoft.com/en-us/defender-xdr/integrate-microsoft-365-defender-secops-use-cases).
