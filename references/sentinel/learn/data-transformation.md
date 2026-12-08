# Custom data ingestion and transformation in Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/data-transformation  
> Microsoft doc last updated: unknown


[Azure Monitor Logs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/data-platform-logs) serves as the data platform for Microsoft Sentinel. All logs ingested into Microsoft Sentinel are stored in a [Log Analytics workspace](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/log-analytics-workspace-overview), and [log queries](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/log-query-overview) written in [Kusto Query Language (KQL)](https://learn.microsoft.com/en-us/en-us/kusto/query/kusto-sentinel-overview?view=microsoft-sentinel&amp;preserve-view=true&amp;toc=%2Fazure%2Fsentinel%2FTOC.json&amp;bc=%2Fazure%2Fsentinel%2Fbreadcrumb%2Ftoc.json) are used to detect threats and monitor your network activity.

Log Analytics gives you a high level of control over the data that gets ingested to your workspace with custom data ingestion and [data collection rules (DCRs)](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-rule-overview). DCRs allow you to both collect and manipulate your data before it's stored in your workspace. DCRs both format and send data to both standard Log Analytics tables and customizable tables for data sources that produce unique log formats.

Filter and split transformations can be applied to data at ingestion time to reduce noise and route data to the appropriate storage tier. These transformations don't require you to create a DCR and are defined in the Microsoft Sentinel's table management page in the Defender portal. For more information, see [Filter and split transformations in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/transformation-filter-split).

## Azure Monitor tools for custom data ingestion in Microsoft Sentinel

Microsoft Sentinel uses the following Azure Monitor tools to control custom data ingestion:

- [**Transformations**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations) are defined in DCRs and apply KQL queries to incoming data before it's stored in your workspace. These transformations can filter out irrelevant data, enrich existing data with analytics or external data, or mask sensitive or personal information.
- The [**Logs ingestion API**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview) allows you to send custom-format logs from any data source to your Log Analytics workspace, and store those logs either in certain standard tables, or in custom-formatted tables that you create. You have full control over the creation of these custom tables, down to specifying the column names and types. The API uses [**DCRs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-rule-overview) to define, configure, and apply transformations to these data flows.

Note

If Microsoft Sentinel is enabled for the Log Analytics workspace, transformations to Analytics tables aren't subject to Azure Monitor's [filtering ingestion charge](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/data-collection/data-collection-transformations#analytics-or-basic-logs), regardless of how much data the transformation filters. This exemption doesn't extend to Basic tables, which incur the filtering charge when a transformation drops more than 50% of the incoming data. Transformations in Microsoft Sentinel otherwise have the same limitations as Azure Monitor. For more information, see [Limitations and considerations](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/data-collection/data-collection-transformations-create#limitations-and-considerations).

### DCR support in Microsoft Sentinel

Ingestion-time transformations are defined in [data collection rules (DCRs)](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-rule-overview), which control the data flow in Azure Monitor. DCRs are used by AMA-based Sentinel connectors and workflows using the [Logs ingestion API](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview). Each DCR contains the configuration for a particular data collection scenario, and multiple connectors or sources can share a single DCR.

[Workspace transformation DCRs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations#workspace-transformation-dcr) support workflows that don't otherwise use DCRs. Workspace transformation DCRs contain transformations for any [supported tables](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/tables-feature-support) and are applied to all traffic sent to that table.

For more information, see:

- [Data collection transformations in Azure Monitor](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations)
- [Logs ingestion API in Azure Monitor Logs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview)
- [Data collection rules in Azure Monitor](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-rule-overview)

## Use cases and sample scenarios

The article [Sample transformations in Azure Monitor](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations-samples) provides description and sample queries for common scenarios using ingestion-time transformations in Azure Monitor. Scenarios that are particularly useful for Microsoft Sentinel include:

- [Reduce data costs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations-samples#reduce-data-costs). Filter data collection by either rows or columns to reduce ingestion and storage costs.
- [Normalize data](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations-samples#normalize-data). Normalize logs with the [Advanced Security Information Model (ASIM)](https://learn.microsoft.com/en-us/azure/sentinel/normalization) to improve the performance of normalized queries. For more information, see [Ingest-time normalization](https://learn.microsoft.com/en-us/azure/sentinel/normalization-ingest-time).
- [Enrich data](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations-samples#enrich-data). Ingestion-time transformations let you improve analytics by enriching your data with extra columns added to the configured KQL transformation. Extra columns might include parsed or calculated data from existing columns.
- [Remove sensitive data](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations-samples#remove-sensitive-data). Ingestion-time transformations can be used to mask or remove personal information such as masking all but the last digits of a social security number or credit card number.

## Data ingestion flow in Microsoft Sentinel

The following image shows where ingestion-time data transformation enters the data ingestion flow in Microsoft Sentinel. This data can be supported standard tables or in a [specific set of custom tables](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/tables-feature-support).



This image shows the cloud pipeline, which represents the data collection component of Azure Monitor. You can learn more about it along with other data collection scenarios in [Data collection rules (DCRs) in Azure Monitor](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-rule-overview#azure-monitor-pipeline).

Microsoft Sentinel collects data in the Log Analytics workspace from multiple sources.

- **Data collected from the Logs ingestion API endpoint or Azure Monitor agent (AMA)** is processed by a specific DCR that may include an ingestion-time transformation.
- **Data from built-in data connectors** is processed in Log Analytics using a combination of hardcoded workflows and ingestion-time transformations in the workspace DCR.

The following table describes DCR support for Microsoft Sentinel data connector types:

| Data connector type | DCR support |
| --- | --- |
| [**Azure Monitor agent (AMA) logs**](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-windows-based), such as: - [Windows Security Events via AMA](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#windows-security-events-via-ama)<br>- [Windows Forwarded Events](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#windows-forwarded-events)<br>- [CEF data](https://learn.microsoft.com/en-us/azure/sentinel/connect-cef-ama)<br>- [Syslog data](https://learn.microsoft.com/en-us/azure/sentinel/connect-cef-syslog) | One or more DCRs associated with the agent |
| **Direct ingestion via [Logs ingestion API](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview)** | DCR specified in API call |
| **Built-in, API-based data connector**, such as: - [Codeless data connectors](https://learn.microsoft.com/en-us/azure/sentinel/isv/create-codeless-connector) | DCR created for connector |
| [**Diagnostic settings-based connections**](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-diagnostic-setting-based) | Workspace transformation DCR with [supported output tables](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/tables-feature-support) |
| **Built-in, API-based data connectors**, such as: - [Legacy codeless data connectors](https://learn.microsoft.com/en-us/azure/sentinel/create-codeless-connector-legacy)<br>- [Azure Functions-based data connectors](https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-functions-template) | Not currently supported |
| **Built-in, service-to-service data connectors**, such as:- [Microsoft Office 365](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-api-based)<br>- [Microsoft Entra ID](https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-active-directory)<br>- [Amazon S3](https://learn.microsoft.com/en-us/azure/sentinel/connect-aws) | Workspace transformation DCR for [tables that support transformations](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/tables-feature-support) |
