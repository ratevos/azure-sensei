# Enable and configure Microsoft Defender Antivirus protection features - Microsoft Defender for Endpoint

> Source: https://learn.microsoft.com/en-us/defender-endpoint/configure-protection-features-microsoft-defender-antivirus  
> Microsoft doc last updated: unknown


Microsoft Defender Antivirus uses several methods to provide threat protection:

- Cloud protection for near-instant detection and blocking of new and emerging threats
- Always-on scanning, using file and process behavior monitoring and other heuristics (also known as "real-time protection")
- Dedicated protection updates based on machine learning, human and automated big-data analysis, and in-depth threat resistance research

You can configure how Microsoft Defender Antivirus uses these methods with [Microsoft Defender for Endpoint Security Configuration Management](https://learn.microsoft.com/en-us/en-us/intune/intune-service/protect/mde-security-integration), [Microsoft Intune](https://learn.microsoft.com/en-us/defender-endpoint/use-intune-config-manager-microsoft-defender-antivirus), Microsoft Configuration Manager, [Group Policy](https://learn.microsoft.com/en-us/defender-endpoint/use-group-policy-microsoft-defender-antivirus), [PowerShell cmdlets](https://learn.microsoft.com/en-us/defender-endpoint/use-powershell-cmdlets-microsoft-defender-antivirus), and [Windows Management Instrumentation (WMI)](https://learn.microsoft.com/en-us/defender-endpoint/use-wmi-microsoft-defender-antivirus).

This section covers configuration for always-on scanning, including how to detect and block apps that are deemed unsafe, but might not be detected as malware.

See [Use next-gen Microsoft Defender Antivirus technologies through cloud protection](https://learn.microsoft.com/en-us/defender-endpoint/cloud-protection-microsoft-defender-antivirus) for how to enable and configure Microsoft Defender Antivirus cloud protection.

## Prerequisites

### Supported operating systems

- Windows
