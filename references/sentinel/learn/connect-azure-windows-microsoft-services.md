# Connect Microsoft Sentinel to Azure, Windows, and Microsoft services

> Source: https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-windows-microsoft-services  
> Microsoft doc last updated: unknown


Microsoft Sentinel uses the Azure foundation to provide built-in, service-to-service support for data ingestion from many Azure and Microsoft 365 services, Amazon Web Services, and various Windows Server services. There are a few different methods through which these connections are made.

Note

For information about feature availability in US Government clouds, see the Microsoft Sentinel tables in [Cloud feature availability for US Government customers](https://learn.microsoft.com/en-us/en-us/azure/security/fundamentals/feature-availability).

## Types of connections

Data connectors for Microsoft Sentinel are grouped into the following types of connectors:

- **API-based** connections
- **Diagnostic settings** connections, some of which are managed by Azure Policy
- **Windows agent**-based connections

See the [data connector reference](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference) to find available data connectors and their related information page. You'll find information that's unique to each connector like Log Analytics tables for data storage and a link to the installation instructions.

The following articles present information that is common to each group of connectors for Microsoft services.

- [API-based data connections](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-api-based)
- [Diagnostic settings-based data connections](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-diagnostic-setting-based)
- [Windows agent-based connections](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-windows-based)

The following integrations are both more unique and popular, and are treated individually, with their own articles:

- [Amazon Web Services (AWS) CloudTrail](https://learn.microsoft.com/en-us/azure/sentinel/connect-aws)
- [Microsoft Entra ID](https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-active-directory)
- [Azure Virtual Desktop](https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-virtual-desktop)
- [Microsoft Defender XDR](https://learn.microsoft.com/en-us/azure/sentinel/connect-microsoft-365-defender)
- [Microsoft Defender for Cloud](https://learn.microsoft.com/en-us/azure/sentinel/connect-defender-for-cloud)
- [Microsoft Purview Information Protection](https://learn.microsoft.com/en-us/azure/sentinel/connect-microsoft-purview)
- [Windows DNS](https://learn.microsoft.com/en-us/azure/sentinel/connect-dns-ama)
- [Windows Security Events](https://learn.microsoft.com/en-us/azure/sentinel/connect-windows-security-events)
