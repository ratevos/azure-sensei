# KQL Jobs, Summary Rules, and Search Jobs - Microsoft Security

> Source: https://learn.microsoft.com/en-us/azure/sentinel/datalake/kql-jobs-summary-rules-search-jobs  
> Microsoft doc last updated: unknown


## Overview

KQL jobs, summary rules, and search jobs let you query and analyze data in Microsoft Sentinel. Each serves different purposes and use cases.

Note

KQL jobs require onboarding to the Microsoft Sentinel data lake. For more information, see [Onboard to the Microsoft Sentinel data lake](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-lake-onboarding).

- **KQL jobs**: Run one-time or scheduled asynchronous queries on data stored in the Microsoft Sentinel data lake. KQL jobs are best for incident investigations using historical logs, enrichment using low-fidelity logs, and scenarios that need queries with joins or unions across multiple tables. For more information, see [KQL jobs](https://learn.microsoft.com/en-us/azure/sentinel/datalake/kql-jobs).
- **Summary rules**: Run frequent summarization jobs to aggregate high volume data such as network and firewall logs. Summary rules run in the background and store results in custom tables in the analytics tier. For more information, see [Summary rules](https://learn.microsoft.com/en-us/azure/sentinel/summary-rules).
- **Search jobs**: Run one-time, long-running asynchronous queries across large datasets. Search jobs are useful when you need to hydrate large volumes of data from a single table into a new custom table within the analytics tier for further investigation or forensic analysis. For more information, see [Search jobs](https://learn.microsoft.com/en-us/azure/sentinel/search-jobs).

## Usage scenarios and feature choice

Use the guidance below to decide which feature best fits your needs.

If you have any of the following requirements, use KQL jobs:

- You need to query up to 12 years of historical data.
- You need to run complex queries involving full KQL operators including joins or unions.
- You need scheduled or ad-hoc investigation capabilities.

Use summary rules if you have any of the following requirements:

- Data is in a workspace that isn't onboarded to Microsoft Sentinel data lake, for example, data in Auxiliary or Basic tiers.
- You need frequent summarization, for example, every 20 minutes.
- You want to use out-of-the-box summary rules templates.

If you have any of the following requirements, use search jobs:

- You have data in archive tier. If you're onboarded to Microsoft Sentinel data lake, to access data older than your onboarding date, use search jobs. For data from your onboarding date onward, use KQL jobs.
- You need to hydrate large volumes of data from a single table.

## Feature comparison

The following table compares KQL jobs, summary rules, and search jobs across scope, limits, and pricing.

| Feature | KQL Jobs | Summary Rules | Search jobs |
| --- | --- | --- | --- |
| **Source data tier** | Microsoft Sentinel data lake tier | Analytics, auxiliary, basic, data lake (except for tables in System tables) | Analytics, data lake (except for tables in System tables). For non-data-lake workspaces: Auxiliary, Basic, Archived tier |
| **Workspace scope** | Any Microsoft Sentinel workspace connected to Microsoft Defender | Any Microsoft Sentinel workspace connected to Microsoft Defender | Any Microsoft Sentinel workspace |
| **Table scope** | Multiple tables | Multiple tables | Single table |
| **Can query federated tables** | Yes | No | No |
| **Query language** | [KQL jobs supported operators](https://learn.microsoft.com/en-us/en-us/azure/sentinel/datalake/kql-jobs#considerations-and-limitations) | Limited [KQL operators](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/summary-rules?tabs=api#create-or-update-a-summary-rule) | [Limited KQL operators](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/search-jobs#kql-query-considerations) |
| **Join support** | Supported | Analytics tier: supported; Basic: join up to five Analytics tables using [`lookup()`](https://learn.microsoft.com/en-us/en-us/azure/data-explorer/kusto/query/lookup-operator) operator | Not supported |
| **Scheduling frequency** | On-demand; Daily, weekly, monthly | 20 minutes to 24 hours | On-demand (long-running searches support up to a 24‑hour timeout) |
| **Lookback period** | Up to 12 years | Up to 1 day | Up to 12 years |
| **Timespan** | - | - | Up to 1 year |
| **Timeout** | 1 hour | 10 minutes | 24 hours |
| **Maximum number of results** | Dependent on query timeout | 500,000 records | 100 million records |
| **Pricing model** | GB of data analyzed | Analytics tier: free; Basic and auxiliary tier: Data scan (Log Analytics pricing model) | GB of data analyzed |
| **Template support** / Health monitoring | Template Support: NoHealth Monitoring: No | Template Support: Yes (Content Hub, ARM)Health Monitoring: LASummaryLogs | Template Support: NoHealth Monitoring: No |
