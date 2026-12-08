# Connect Azure Virtual Desktop to Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-virtual-desktop  
> Microsoft doc last updated: unknown


This article describes how you can monitor your Azure Virtual Desktop environments using Microsoft Sentinel.

For example, monitoring your Azure Virtual Desktop environments can enable you to provide more remote work using virtualized desktops, while maintaining your organization's security posture.

## Azure Virtual Desktop data in Microsoft Sentinel

Azure Virtual Desktop data in Microsoft Sentinel includes the following types:

| Data | Description |
| --- | --- |
| **Windows event logs** | Windows event logs from the Azure Virtual Desktop environment are streamed into a Microsoft Sentinel-enabled Log Analytics workspace in the same manner as Windows event logs from other Windows machines, outside of the Azure Virtual Desktop environment. Install the Azure Monitor Agent onto your Windows machine and configure the Windows event logs to be sent to the Log Analytics workspace.For more information, see:- [Install Azure Monitor Agent on Windows client devices using the client installer](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/agents/azure-monitor-agent-windows-client)- [Collect Windows events with Azure Monitor Agent](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/agents/data-collection-windows-events)- [Windows Security Events via AMA connector for Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#windows-security-events-via-ama) |
| **Microsoft Defender for Endpoint alerts** | To configure Defender for Endpoint for Azure Virtual Desktop, use the same procedure as you would for any other Windows endpoint. For more information, see: - [Set up Microsoft Defender for Endpoint deployment](https://learn.microsoft.com/en-us/en-us/windows/security/threat-protection/microsoft-defender-atp/production-deployment)- [Connect data from Microsoft Defender XDR to Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/connect-microsoft-365-defender) |
| **Azure Virtual Desktop diagnostics** | Azure Virtual Desktop diagnostics is a feature of the Azure Virtual Desktop PaaS service, which logs information whenever someone assigned Azure Virtual Desktop role uses the service. Each log contains information about which Azure Virtual Desktop role was involved in the activity, any error messages that appear during the session, tenant information, and user information. The diagnostics feature creates activity logs for both user and administrative actions. For more information, see [Use Log Analytics for the diagnostics feature in Azure Virtual Desktop](https://learn.microsoft.com/en-us/en-us/azure/virtual-desktop/diagnostics-log-analytics). |

## Connect Azure Virtual Desktop data

To start ingesting Azure Virtual Desktop data into Microsoft Sentinel, use the instructions from the Azure Virtual Desktop documentation.

For more information, see [Push Azure Virtual Desktop data to your Log Analytics workspace](https://learn.microsoft.com/en-us/en-us/azure/virtual-desktop/diagnostics-log-analytics).

## Find your data

After Azure Virtual Desktop data is connected to Microsoft Sentinel, run queries against your Log Analytics data.

For example, see sample queries from the [Azure Virtual Desktop documentation](https://learn.microsoft.com/en-us/en-us/azure/virtual-desktop/diagnostics-log-analytics).

Microsoft Sentinel also provides built-in queries in the **General** &gt; **Logs** &gt; **Azure Virtual Desktop** area:


