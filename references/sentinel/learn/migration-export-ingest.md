# Microsoft Sentinel Migration: Ingest Data into Target Platform

> Source: https://learn.microsoft.com/en-us/azure/sentinel/migration-export-ingest  
> Microsoft doc last updated: unknown


To ingest exported historical SIEM data into a target platform, first ensure you have chosen a [target platform for historical data](https://learn.microsoft.com/en-us/azure/sentinel/migration-ingestion-target-platform), selected a [data transfer tool for migration ingestion](https://learn.microsoft.com/en-us/azure/sentinel/migration-ingestion-tool), and stored the data in a staging location.

This article describes how to export data from your legacy SIEM and ingest historical data into Microsoft Sentinel data lake, Azure Data Explorer, or Azure Blob Storage.

## Export data from the legacy SIEM

In general, SIEMs can export or dump data to a file in your local file system, so you can use this method to extract the historical data. It’s also important to set up a staging location for your exported files. The tool you use to transfer the data ingestion can copy the files from the staging location to the target platform. For information about the tools you can use for data ingestion, see [Select a target Microsoft platform to host the exported historical data](https://learn.microsoft.com/en-us/azure/sentinel/migration-ingestion-target-platform).

This diagram shows the high-level export and ingestion process.



To export data from your current SIEM, see one of the following sections:

- [Export data from ArcSight](https://learn.microsoft.com/en-us/azure/sentinel/migration-arcsight-historical-data)
- [Export data from Splunk](https://learn.microsoft.com/en-us/azure/sentinel/migration-splunk-historical-data)
- [Export data from QRadar](https://learn.microsoft.com/en-us/azure/sentinel/migration-qradar-historical-data)

## Ingest data to Microsoft Sentinel data lake

Microsoft Sentinel data lake is the native data layer of the Microsoft Sentinel platform. It's the simplest path to a unified, queryable history of your security data inside Microsoft Sentinel and the recommended platform for long-term data retention.

To ingest your historical data into Microsoft Sentinel data lake (as shown in the export and ingestion process diagram), use the [Custom Log Ingestion tool](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/logs/tutorial-logs-ingestion-portal).

## Ingest to Azure Data Explorer (ADX)

Azure Data Explorer (ADX) is a fast, scalable data exploration service. To ingest your historical data into ADX:

1. LightIngest supports Windows only. [Install and configure LightIngest](https://learn.microsoft.com/en-us/en-us/azure/data-explorer/lightingest) on the Windows system where logs are exported, or install LightIngest on another Windows system that has access to the exported logs.
2. If you don't have an existing ADX cluster, create a new cluster and copy the connection string. Learn how to [set up ADX](https://learn.microsoft.com/en-us/en-us/azure/data-explorer/create-cluster-database-portal).
3. In ADX, create tables and define a schema for the CSV or JSON format (for QRadar). Learn how to [create a table and define a schema using sample data](https://learn.microsoft.com/en-us/en-us/azure/data-explorer/ingest-sample-data) or [create a table and define a schema without sample data](https://learn.microsoft.com/en-us/en-us/azure/data-explorer/one-click-table).
4. [Run LightIngest](https://learn.microsoft.com/en-us/en-us/azure/data-explorer/lightingest#run-lightingest) with the folder path that includes the exported logs as the path, and the ADX connection string as the output. When you run LightIngest, ensure that you provide the target ADX table name, that the argument pattern is set to `*.csv`, and the format is set to `.csv` (or `json` for QRadar).

## Ingest to Azure Blob Storage

To ingest your historical data into Azure Blob Storage:

1. [Install and configure AzCopy](https://learn.microsoft.com/en-us/en-us/azure/storage/common/storage-use-azcopy-v10) on the system to which you exported the logs. Alternatively, install AzCopy on another system that has access to the exported logs.
2. [Create an Azure Blob Storage account](https://learn.microsoft.com/en-us/en-us/azure/storage/common/storage-account-create) and copy the authorized [Microsoft Entra ID](https://learn.microsoft.com/en-us/en-us/azure/storage/common/storage-use-azcopy-v10#option-1-use-azure-active-directory) credentials or [Shared Access Signature](https://learn.microsoft.com/en-us/en-us/azure/storage/common/storage-use-azcopy-v10#option-2-use-a-sas-token) token.
3. [Run AzCopy](https://learn.microsoft.com/en-us/en-us/azure/storage/common/storage-use-azcopy-v10#run-azcopy) with the folder path that includes the exported logs as the source, and the Azure Blob Storage connection string as the output.
