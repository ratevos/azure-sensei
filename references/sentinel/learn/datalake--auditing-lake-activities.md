# Audit Log for Microsoft Sentinel Data Lake and Graph in Microsoft Purview Portal

> Source: https://learn.microsoft.com/en-us/azure/sentinel/datalake/auditing-lake-activities  
> Microsoft doc last updated: unknown


This article explains how to access, search, and interpret audit logs for Microsoft Sentinel data lake and graph activities in the Microsoft Purview portal.

The audit log helps you investigate specific activities across Microsoft services. Microsoft Sentinel data lake and graph activities are audited and can be searched in the audit log. The audit log provides a record of activities that are performed by users and administrators in Microsoft Sentinel data lake and graph, such as:

- Accessing data in lake via KQL queries
- Running notebooks on data lake
- Create/ edit/ run/ delete jobs
- Run graph query
- Create and run MCP tools

Auditing is automatically turned on for Microsoft Sentinel data lake and graph. All Microsoft Sentinel data lake and graph activities are logged in the audit log automatically.

## Prerequisites

Microsoft Sentinel data lake and graph uses the [Microsoft Purview auditing solution](https://learn.microsoft.com/en-us/en-us/purview/audit-solutions-overview). Before you can look at the audit data, you need to turn on auditing in the Microsoft Purview portal. For more information, see [Turn auditing on or off](https://learn.microsoft.com/en-us/en-us/purview/audit-log-enable-disable).

To access the audit log, you need to have the **View-Only Audit Logs** or **Audit Logs** role in Exchange Online. By default, those roles are assigned to the Compliance Management and Organization Management role groups.

Note

Global administrators in Office 365 and Microsoft 365 are automatically added as members of the Organization Management role group in Exchange Online.

Important

Global Administrator is a highly privileged role that should be limited to scenarios when you can't use an existing role. Microsoft recommends that you use roles with the fewest permissions. Using accounts with lower permissions helps improve security for your organization.

## Microsoft Sentinel data lake and graph activities

The following linked articles list the audited events for Microsoft Sentinel data lake and graph activities:

- [Microsoft Sentinel data lake onboarding activities](https://learn.microsoft.com/en-us/en-us/purview/audit-log-activities#microsoft-sentinel-data-lake-onboarding-activities)
- [Microsoft Sentinel data lake notebook activities](https://learn.microsoft.com/en-us/en-us/purview/audit-log-activities#microsoft-sentinel-data-lake-notebook-activities)
- [Microsoft Sentinel data lake job activities](https://learn.microsoft.com/en-us/en-us/purview/audit-log-activities#microsoft-sentinel-data-lake-job-activities)
- [Microsoft Sentinel data lake KQL activities](https://learn.microsoft.com/en-us/en-us/purview/audit-log-activities#microsoft-sentinel-data-lake-kql-activities)
- [Microsoft Sentinel AI tool activities](https://aka.ms/sentinel-ai-tool-activities)
- [Microsoft Sentinel graph activities](https://aka.ms/sentinel-graph-activities)

For detailed audit log schema information, see [Microsoft Sentinel data lake and graph schema](https://aka.ms/sentinel-lake-audit-schema).

## Search the audit log

Follow these steps to search the audit log:

1. Navigate to the [Microsoft Purview portal](https://purview.microsoft.com) and select **Audit**.
2. On the **New Search** page, filter the activities, dates, and users you want to audit.
3. Select **Search**

    
4. Export your results to Excel for further analysis.

For step-by-step instructions, see [Search the audit sign in the Microsoft Purview portal](https://learn.microsoft.com/en-us/en-us/purview/audit-new-search).

Audit log record retention is based on Microsoft Purview retention policies. For more information, see [Manage audit log retention policies](https://learn.microsoft.com/en-us/en-us/purview/audit-log-retention-policies).

## Search for events using a PowerShell script

Before you run this script, make sure you have the **View-Only Audit Logs** or **Audit Logs** role in Exchange Online and that you can connect to Exchange Online via remote PowerShell.

You can use the following PowerShell code snippet to query the Office 365 Management API to retrieve information about Microsoft Sentinel data lake and graph audit events. This script opens a remote Exchange Online session, imports the session cmdlets, and then runs `Search-UnifiedAuditLog` to search for audit log entries within a specified date range and record type.

```PowerShell
$cred = Get-Credential
$s = New-PSSession -ConfigurationName microsoft.exchange -ConnectionUri https://outlook.office365.com/powershell-liveid/ -Credential $cred -Authentication Basic -AllowRedirection 
Import-PSSession $s
Search-UnifiedAuditLog -StartDate 2023/03/12 -EndDate 2023/03/20 -RecordType <ID>
```

Note

See the API column in [Audit activities](https://learn.microsoft.com/en-us/en-us/purview/audit-log-activities) for the record type values.

For instructions on using PowerShell to search the audit log, see [Use a PowerShell script to search the audit log](https://learn.microsoft.com/en-us/en-us/purview/audit-log-search-script)
