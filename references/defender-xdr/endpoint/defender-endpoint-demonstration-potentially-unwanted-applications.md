# Microsoft Defender for Endpoint Potentially unwanted applications (PUA) demonstration - Microsoft Defender for Endpoint

> Source: https://learn.microsoft.com/en-us/defender-endpoint/defender-endpoint-demonstration-potentially-unwanted-applications  
> Microsoft doc last updated: unknown


The Potentially Unwanted Applications (PUA) protection feature in Microsoft Defender Antivirus can identify and block PUAs from downloading and installing on endpoints in your network. These applications aren't considered viruses, malware, or other types of threats, but might perform actions on endpoints that adversely affect their performance or use.

## Prerequsites

- Enable PUA protection. For more information, see the [Detect and block Potentially Unwanted Applications](https://learn.microsoft.com/en-us/defender-endpoint/detect-block-potentially-unwanted-apps-microsoft-defender-antivirus) article.
- You can also [download and use the PowerShell script](https://www.powershellgallery.com/packages/WindowsDefender_InternalEvaluationSettings/) to enable this setting and others.

### Supported operating systems

- Windows 11 or Windows 10
- Windows Server 2022
- Windows Server 2019
- Windows Server 2016
- Windows Server 2012 R2
- Windows Server 2008 R2 SP1
- macOS
- Linux

## Scenario

1. Go to http://www.amtso.org/feature-settings-check-potentially-unwanted-applications/
2. Click "Download the Potentially Unwanted Application 'test' file" link
3. After downloading the file, it's automatically blocked and prevented from running.
