# Manage Microsoft Defender Antivirus in your business - Microsoft Defender for Endpoint

> Source: https://learn.microsoft.com/en-us/defender-endpoint/configuration-management-reference-microsoft-defender-antivirus  
> Microsoft doc last updated: unknown


Tip

For the best experience, please choose 1 method for configuring the Microsoft Defender Antivirus policies.

Important

Group Policy (GPO) wins over Microsoft Configuration Manager wins over Microsoft Intune wins over Microsoft Defender for Endpoint Security Configuration Management, Powershell, WMI, or MpCmdRun. You can manage and configure Microsoft Defender Antivirus with the following tools:

- [Microsoft Defender for Endpoint Security Configuration Management](https://learn.microsoft.com/en-us/en-us/intune/intune-service/protect/mde-security-integration)
- [Microsoft Intune](https://learn.microsoft.com/en-us/en-us/intune/intune-service/protect/endpoint-security-antivirus-policy)
- [Microsoft Configuration Manager](https://learn.microsoft.com/en-us/en-us/intune/configmgr/protect/deploy-use/endpoint-protection-configure)
- [Group Policy](https://learn.microsoft.com/en-us/defender-endpoint/use-group-policy-microsoft-defender-antivirus)
- [PowerShell cmdlets](https://learn.microsoft.com/en-us/defender-endpoint/use-powershell-cmdlets-microsoft-defender-antivirus)
- [Windows Management Instrumentation (WMI)](https://learn.microsoft.com/en-us/defender-endpoint/use-wmi-microsoft-defender-antivirus)
- The [Microsoft Malware Protection Command Line Utility](https://learn.microsoft.com/en-us/defender-endpoint/command-line-arguments-microsoft-defender-antivirus) (MpCmdRun.exe)

## Prerequisites

### Supported operating systems

- Windows
- Windows Server

The following articles provide further information, links, and resources for using these tools to manage and configure Microsoft Defender Antivirus.

| Article | Description |
| --- | --- |
| [Manage Microsoft Defender Antivirus with Microsoft Defender for Endpoint Security Configuration Management](https://learn.microsoft.com/en-us/en-us/intune/intune-service/protect/mde-security-integration) | Information about using the Microsoft Defender for Endpoint Security Configuration Management to configure, manage, and report, Microsoft Defender Antivirus |
| [Manage Microsoft Defender Antivirus with Microsoft Intune and Microsoft Configuration Manager](https://learn.microsoft.com/en-us/defender-endpoint/use-intune-config-manager-microsoft-defender-antivirus) | Information about using Intune and Configuration Manager to deploy, manage, report, and configure Microsoft Defender Antivirus |
| [Manage Microsoft Defender Antivirus with Group Policy settings](https://learn.microsoft.com/en-us/defender-endpoint/use-group-policy-microsoft-defender-antivirus) | List of all Group Policy settings located in ADMX templates |
| [Manage Microsoft Defender Antivirus with PowerShell cmdlets](https://learn.microsoft.com/en-us/defender-endpoint/use-powershell-cmdlets-microsoft-defender-antivirus) | Instructions for using PowerShell cmdlets to manage Microsoft Defender Antivirus, plus links to documentation for all cmdlets and allowed parameters |
| [Manage Microsoft Defender Antivirus with Windows Management Instrumentation (WMI)](https://learn.microsoft.com/en-us/defender-endpoint/use-wmi-microsoft-defender-antivirus) | Instructions for using WMI to manage Microsoft Defender Antivirus, plus links to documentation for the WMIv2 APIs (including all classes, methods, and properties) |
| [Configure and manage Microsoft Defender Antivirus with the MpCmdRun command-line tool](https://learn.microsoft.com/en-us/defender-endpoint/command-line-arguments-microsoft-defender-antivirus) | Instructions on using the dedicated command-line tool to manage and use Microsoft Defender Antivirus |

If you experience high CPU utilization in Antimalware Service Executable | Microsoft Defender Antivirus Service | MsMpEng.exe, see [Performance analyzer for Microsoft Defender Antivirus](https://learn.microsoft.com/en-us/defender-endpoint/tune-performance-defender-antivirus)

Tip

If you're looking for Antivirus related information for other platforms, see the following articles:

- [Set preferences for Microsoft Defender for Endpoint on macOS](https://learn.microsoft.com/en-us/defender-endpoint/mac-preferences)
- [Microsoft Defender for Endpoint on Mac](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-mac)
- [macOS Antivirus policy settings for Microsoft Defender Antivirus for Intune](https://learn.microsoft.com/en-us/en-us/intune/intune-service/protect/antivirus-microsoft-defender-settings-macos)
- [Set preferences for Microsoft Defender for Endpoint on Linux](https://learn.microsoft.com/en-us/defender-endpoint/linux-preferences)
- [Microsoft Defender for Endpoint on Linux](https://learn.microsoft.com/en-us/defender-endpoint/microsoft-defender-endpoint-linux)
- [Configure Defender for Endpoint on Android features](https://learn.microsoft.com/en-us/defender-endpoint/android-configure)
- [Configure Microsoft Defender for Endpoint on iOS features](https://learn.microsoft.com/en-us/defender-endpoint/ios-configure-features)
