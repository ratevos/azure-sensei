# Notice and attribution

This project is not affiliated with, endorsed by, or supported by Microsoft. Microsoft, Azure, Microsoft Entra, Intune, Microsoft Defender, Microsoft Purview, Microsoft Sentinel, Exchange and related names are trademarks of the Microsoft group of companies.

## Third-party documentation

The files in `references/` are derived from Microsoft documentation published in the public GitHub repositories below. They were **modified**: converted to standalone Markdown, include fragments inlined, images removed, links rewritten to absolute Microsoft Learn URLs, and some content filtered or condensed. The files in `references/permissions/` are lookup tables **generated** from those sources. Every reference file names its original Microsoft Learn page in a `Source:` line at the top.

| Source repository | Used for | Documentation license | Code samples |
|---|---|---|---|
| [MicrosoftDocs/entra-docs](https://github.com/MicrosoftDocs/entra-docs) | Entra ID, Conditional Access, tenant restrictions, Global Secure Access | MIT, Copyright (c) Microsoft Corporation (`licenses/MIT-entra-docs.txt`) | MIT |
| [MicrosoftDocs/azure-aks-docs](https://github.com/MicrosoftDocs/azure-aks-docs) | AKS | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) | MIT |
| [MicrosoftDocs/azure-docs](https://github.com/MicrosoftDocs/azure-docs) | Resource Manager, Azure RBAC, Azure Policy, management groups | CC BY 4.0 | MIT |
| [MicrosoftDocs/azure-docs-cli](https://github.com/MicrosoftDocs/azure-docs-cli) | Azure CLI reference | CC BY 4.0 | MIT |
| [MicrosoftDocs/office-docs-powershell](https://github.com/MicrosoftDocs/office-docs-powershell) | Exchange Online and Security & Compliance PowerShell | CC BY 4.0 | MIT |
| [MicrosoftDocs/microsoft-365-docs](https://github.com/MicrosoftDocs/microsoft-365-docs) | Microsoft 365 admin center | CC BY 4.0 | MIT |
| [microsoftgraph/microsoft-graph-docs-contrib](https://github.com/microsoftgraph/microsoft-graph-docs-contrib) | Microsoft Graph API and permissions | CC BY 4.0 | MIT |

The files in `references/purview/dlp/`, `references/purview/device-onboarding/`, `references/intune/learn/`, `references/defender-xdr/xdr/`, `references/defender-xdr/endpoint/` and `references/sentinel/learn/` have no public source repository. They were fetched from the Markdown source that learn.microsoft.com serves for each page (`scripts/fetch_learn.py`) and modified the same way. Use of that content is governed by the [Microsoft Learn terms of use](https://learn.microsoft.com/en-us/legal/termsofuse); each file links its source page.

Full license texts: `licenses/CC-BY-4.0.txt`, `licenses/MIT-entra-docs.txt`, `licenses/MIT-code-samples.txt`.

Documentation content © Microsoft Corporation. Microsoft's licenses don't grant rights to its trademarks, logos or other marks.

## This project's own files

`SKILL.md`, `PERMISSIONS.md`, `README.md`, `scripts/` and `evals/` are original to this project and licensed under the license in `LICENSE`.
