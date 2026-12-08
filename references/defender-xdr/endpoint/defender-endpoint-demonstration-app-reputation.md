# Microsoft Defender for Endpoint SmartScreen app reputation demonstration - Microsoft Defender for Endpoint

> Source: https://learn.microsoft.com/en-us/defender-endpoint/defender-endpoint-demonstration-app-reputation  
> Microsoft doc last updated: unknown


Test how Microsoft Defender for Endpoint SmartScreen helps you identify phishing and malware websites based on App reputation.

## Prerequisites

- Microsoft Edge or Internet Explorer browser required.

### Supported operating systems

- Windows 11
- Windows 10
- Windows Server 2016 and later
- Windows Server 2012 R2
- Windows Server 2008 R2
- Azure Stack HCI OS, version 23H2 and later.

## Scenario Demos

### Known good program

This program has a good reputation; the download should run uninterrupted:

- [Known good program download](https://demo.smartscreen.msft.net/download/known/freevideo.exe)

    Launching this link should render a message similar to the following:

    

### Unknown program

Because the program download doesn't have sufficient reputation to ensure that it's trustworthy, SmartScreen will show a warning before running the program download.

- [Unknown program](https://demo.smartscreen.msft.net/download/unknown/freevideo.exe)

    Launching this link should render a message similar to the following:

    

### Known malware

This download is known malware; SmartScreen should block this program from running.

- [Known malware](https://demo.smartscreen.msft.net/download/known/knownmalicious.exe)

    Launching this link should render a message similar to the following:

    

## Learn more

[Microsoft Defender SmartScreen Documentation](https://learn.microsoft.com/en-us/en-us/windows/security/operating-system-security/virus-and-threat-protection/microsoft-defender-smartscreen/)
