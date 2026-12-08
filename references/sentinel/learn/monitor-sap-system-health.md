# Monitor the health of the connection between Microsoft Sentinel and your SAP system

> Source: https://learn.microsoft.com/en-us/azure/sentinel/monitor-sap-system-health  
> Microsoft doc last updated: unknown


After you [deploy the SAP solution](https://learn.microsoft.com/en-us/azure/sentinel/sap/deployment-overview), you want to ensure proper functioning and performance of your SAP systems, and keep track of system role, connectivity, and log ingestion. This article describes how to look up system role and health from workspace tables and functions, and how to use a dedicated alert rule template to monitor the health of your SAP systems.

## Prerequisites

Before you can perform the procedures in this article, you need to have an SAP data connector connected to your SAP system. SAP logs aren't displayed in the Microsoft Sentinel **Logs** page until your SAP system is connected and data starts streaming into Microsoft Sentinel. For more information, see [Connect your SAP system to Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/sap/deploy-data-connector-agentless).

## Check your SAP data connector's health and connectivity

The agentless data connector page lists the SAP systems (SIDs) you configured, but system role and health are no longer surfaced there as a table. Query them from the workspace instead:

- **System role (production or nonproduction)**. Use the [SAPSystems](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-solution-function-reference#sapsystems) KQL function, which reads the *SAP - Systems* watchlist and returns the `SystemRole` value for each SID. Role also affects billing - see [Solution pricing](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-applications-overview#solution-pricing). Typical values include:

    | Value | Description |
    | --- | --- |
    | **Production** | The system is defined by the SAP admin as a production system. |
    | **Non-production** | Roles such as development, test, quality assurance, or training. |
    | *(empty or missing)* | The *SAP - Systems* watchlist isn't populated for the SID yet, or the ABAP user can't read the T000 table. Microsoft Sentinel treats an unknown SID as production for security and billing purposes. Populate the watchlist and validate the role permissions on `T000`. |
- **Health**. Query the **SentinelHealth** table for the SAP data connector, or turn on the *SAP - Data collection health check* alert rule template (see the next sections). Typical signals include:

    | Value | Description |
    | --- | --- |
    | **Success** | Microsoft Sentinel identified both logs and a heartbeat from the system. |
    | **Success with warnings** | Connection succeeded, but some log streams returned errors or the ABAP user is missing authorizations. Check the Microsoft Sentinel role definitions on the SAP system, including read access to `T000`. |
    | **Failure** | Microsoft Sentinel can't reach the SAP system or the credentials are invalid. Review the [troubleshooting steps](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-deploy-troubleshoot). |

## View SAP logs streaming into Microsoft Sentinel

The agentless data connector streams SAP logs into standard Log Analytics tables such as `ABAPAuditLog`, `ABAPAuthorizationDetails`, `ABAPChangeDocsLog`, and `ABAPUserDetails`. Query them from Microsoft Sentinel **Logs** (Azure portal) or from **Advanced hunting** (Defender portal). For example, run `ABAPAuditLog | take 50` to confirm that data is arriving.

For the full list of tables and the recommended KQL functions to query them, see [Log and table reference for the Microsoft Sentinel solution for SAP applications](https://learn.microsoft.com/en-us/azure/sentinel/sap-solution-log-reference).

### Find gaps and analyze ingestion volume

Recent records confirm that data is arriving, but don't establish that earlier collection windows are complete. Use the [gap-detection KQL on GitHub](https://github.com/Azure/Azure-Sentinel/blob/master/Solutions/SAP/Tools/TimeSliceBackfill/README.md#finding-gaps) to identify completed time windows without events in `ABAPAuditLog`. Filter the query to the SAP system and client you want to investigate. Empty windows can reflect normal quiet periods, so check `SentinelHealth` and SAP Cloud Integration message processing logs before treating them as missing data.

For truncation markers, daily volume, projected monthly volume, hourly peaks, and high-volume accounts, use the [SAP ingestion analysis KQL on GitHub](https://github.com/Azure/Azure-Sentinel/blob/master/Solutions/SAP/Tools/TimeSliceBackfill/README.md#sap-ingestion-analysis-and-exclusion-candidates). These queries analyze ingested audit data and don't require running the backfill script. Volume projections aren't billing estimates, and high volume alone doesn't justify excluding an account. Review detection coverage and audit requirements with your SAP and security teams before configuring exclusions.

## Check the SentinelHealth table for health indicators

The **SentinelHealth** table in Microsoft Sentinel contains health indicators for the SAP data connector, among others. You can query this table to get a summary of the health of your SAP systems.

For more information, see:

- [Auditing and health monitoring in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/health-audit)
- [Turn on auditing and health monitoring for Microsoft Sentinel (preview)](https://learn.microsoft.com/en-us/azure/sentinel/enable-monitoring)
- [Monitor the health of your data connectors](https://learn.microsoft.com/en-us/azure/sentinel/monitor-data-connector-health)
- [Microsoft Sentinel health tables reference](https://learn.microsoft.com/en-us/azure/sentinel/health-table-reference)

## Use an alert rule template to monitor the health of your SAP systems

The Microsoft Sentinel for SAP solution includes an alert rule template designed to give you insight into the health of the SAP data collection.

The rule needs at least seven days of loading history to detect the different seasonality patterns. We recommend a value of 14 days for the alert rule **Look back** parameter to allow detection of weekly activity profiles.

Once the alert rule is activated, it judges the recent telemetry and log volume observed on the workspace according to the history learned. The rule then alerts on potential issues, dynamically assigning severities according to the scope of the problem.

To turn on the analytics rule in Microsoft Sentinel, select **Analytics &gt; Rule templates**, and locate the *SAP - Data collection health check* alert rule.

The analytics rule does the following:

- Evaluates the connector's health signals.
- Evaluates telemetry data.
- Evaluates alerts on log continuation and other system connectivity issues, if any are found.
- Learns the log ingestion history, and therefore works better with time.

The following screenshot shows an example of an alert generated by the *SAP - Data collection health check* alert rule:
