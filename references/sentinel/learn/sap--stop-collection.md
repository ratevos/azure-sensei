# Stop SAP data collection - Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/sap/stop-collection  
> Microsoft doc last updated: unknown


There might be instances where you need to halt data collection from your SAP applications by the Microsoft Sentinel agentless data connector, whether for maintenance, troubleshooting, or other administrative reasons.

Stopping data collection has two parts:

1. Disable or remove the agentless data connector so Microsoft Sentinel stops polling your SAP system.
2. Reverse the SAP-side configuration you applied when you [prepared your SAP system](https://learn.microsoft.com/en-us/azure/sentinel/sap/preparing-sap), if you no longer plan to ingest SAP data.

## Prerequisites

Before you stop data collection from your SAP applications, ensure you have administrative access to:

- The Log Analytics workspace that's enabled for Microsoft Sentinel. For more information, see [Roles and permissions in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/roles).
- Your SAP system, so you can reverse the ABAP role and connectivity configuration.
- Your SAP Cloud Integration tenant, so you can pause or undeploy the **Data Collector** integration flow.

## Stop log ingestion

To stop ingestion without permanently removing the connector, pause the **Data Collector** integration flow in SAP Cloud Integration. Microsoft Sentinel stops receiving new records until you redeploy the integration flow.

To stop ingestion permanently:

1. In Microsoft Sentinel, select **Configuration** &gt; **Data connectors** and search for **Microsoft Sentinel for SAP - agentless**.
2. Select the data connector row and then select **Open connector page** in the side pane.
3. Under **Configuration**, remove each configured SAP system (SID). Removing every SID stops ingestion and billing for those systems.
4. Undeploy the **Data Collector** integration flow from SAP Cloud Integration.
5. Optionally, delete the data collection rule (DCR), data collection endpoint (DCE), and the Entra ID app registration that were created for the connector.

## Remove the user role from your ABAP system

If you're stopping ingestion and don't plan to reconnect, remove the ABAP user, the **MSFTSEN\_SENTINEL\_READER** role, and any optional Change Requests you installed while preparing your SAP system.
