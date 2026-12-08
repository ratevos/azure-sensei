# Transform or customize data at ingestion time in Microsoft Sentinel (preview)

> Source: https://learn.microsoft.com/en-us/azure/sentinel/configure-data-transformation  
> Microsoft doc last updated: unknown


This article describes how to configure [ingestion-time data transformation and custom log ingestion](https://learn.microsoft.com/en-us/azure/sentinel/data-transformation) for use in Microsoft Sentinel.

Ingestion-time data transformation provides customers with more control over the ingested data. Supplementing the pre-configured, hardcoded workflows that create standardized tables, ingestion time-transformation adds the capability to filter and enrich the output tables, even before running any queries. Custom log ingestion uses the Custom Log API to normalize custom-format logs so they can be ingested into certain standard tables, or alternatively, to create customized output tables with user-defined schemas for ingesting these custom logs.

These two mechanisms are configured using Data Collection Rules (DCRs), either in the Log Analytics portal, or via API or ARM template. This article will help you choose which kind of DCR you need for your particular data connector, and direct you to the instructions for each scenario.

## Prerequisites

Before you start configuring DCRs for data transformation:

- **Learn more about data transformation and DCRs in Azure Monitor and Microsoft Sentinel**. For more information, see:

    - [Data collection rules in Azure Monitor](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-rule-overview)
    - [Logs ingestion API in Azure Monitor Logs (Preview)](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview)
    - [Transformations in Azure Monitor Logs (preview)](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations)
    - [Data transformation in Microsoft Sentinel (preview)](https://learn.microsoft.com/en-us/azure/sentinel/data-transformation)
- **Verify data connector support**. Make sure that your data connectors are supported for data transformation.

    In our [data connector reference](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference) article, check the section for your data connector to understand which types of DCRs are supported. Continue in this article to understand how the DCR type you select affects the remaining steps to configure and transform your data.

## Determine your requirements

Use the following table to determine which DCR type you need based on your ingestion scenario.

| If you are ingesting | Ingestion-time transformation is... | Use this DCR type |
| --- | --- | --- |
| **Custom data** through the [**Log Ingestion API**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview) | - Required<br>- Included in the DCR that defines the data model | Standard DCR |
| **Built-in data types**(Syslog, CommonSecurityLog, WindowsEvent, SecurityEvent) using the Azure Monitor Agent | - Optional<br>- If desired, added to the DCR that configures how this data is being ingested | Standard DCR |
| **Built-in data types**from most other sources | - Optional<br>- If desired, added to the DCR attached to the Workspace where this data is being ingested | Workspace transformation DCR |

## Configure your data transformation

Use the following procedures from the Log Analytics and Azure Monitor documentation to configure your data transformation DCRs.

### Direct ingestion through the Log Ingestion API

For [direct ingestion through the Log Ingestion API](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/logs-ingestion-api-overview), use the following tutorials:

- Walk through a tutorial for [ingesting logs using the Azure portal](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/tutorial-logs-ingestion-portal).
- Walk through a tutorial for [ingesting logs using Azure Resource Manager (ARM) templates and REST API](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/tutorial-logs-ingestion-api).

### Workspace transformations

For [workspace transformations](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations-workspace), use the following tutorials:

- Walk through a tutorial for [configuring workspace transformation using the Azure portal](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/tutorial-workspace-transformations-portal).
- Walk through a tutorial for [configuring workspace transformation using Azure Resource Manager (ARM) templates and REST API](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/tutorial-workspace-transformations-api).

### Data collection rule structure and transformation reference

For more information, see [data collection rules](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-rule-overview):

- [Structure of a data collection rule in Azure Monitor (preview)](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-rule-structure)
- [Data collection transformations in Azure Monitor (preview)](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/essentials/data-collection-transformations)

After you complete a Log Ingestion API or workspace transformation DCR configuration procedure, return to Microsoft Sentinel to verify that your data is being ingested based on the transformation you configured. It may take up to 60 minutes for the data transformation configurations to apply.

## Migrate to ingestion-time data transformation

If you currently have custom Microsoft Sentinel data connectors, or built-in, API-based data connectors, you may want to migrate to using ingestion-time data transformation.

Use one of the following methods:

- Configure a DCR to define, from scratch, the custom ingestion from your data source to a new table. You might use this option if you want to use a new schema that doesn't have the current column suffixes, and doesn't require query-time Kusto Query Language (KQL) functions to standardize your data.

    Warning

    Deleting the legacy table and custom data connector is irreversible and might affect existing queries, workbooks, or integrations that reference them.

    After you've verified that your data is properly ingested to the new table, you can delete the legacy table, as well as your legacy, custom data connector.
- Continue using the custom table created by your custom data connector. You might use this option if you have a lot of custom security content created for your existing table. In such cases, see [Migrate from Data Collector API and custom fields-enabled tables to DCR-based custom logs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/custom-logs-migrate) in the Azure Monitor documentation.
