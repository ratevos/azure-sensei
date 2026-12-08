# Security content reference for Dynamics 365 Finance and Operations

> Source: https://learn.microsoft.com/en-us/azure/sentinel/dynamics-365/dynamics-365-finance-operations-security-content  
> Microsoft doc last updated: unknown


This article details the security content available for the Microsoft Sentinel solution for Dynamics 365 Finance and Operations.

[Learn more about the solution](https://learn.microsoft.com/en-us/azure/sentinel/dynamics-365/dynamics-365-finance-operations-solution-overview).

## Built-in analytics rules

| Rule name | Description | Source action | Tactics |
| --- | --- | --- | --- |
| **F&O – Non-interactive account mapped to self or sensitive privileged user** | Identifies changes to Microsoft Entra Client Apps registered for Finance & Operations, specifically when: - A new client is mapped to a predefined list of sensitive privileged user accounts, or - When a user associates a client app with their own account. | Mapping modifications in Finance and Operations portal, under **Modules &gt; System Administration &gt; Microsoft Entra Applications**. Data source: `FinanceOperationsActivity_CL` | Credential Access, Persistence, Privilege Escalation |
| **F&O – Mass update or deletion of user account records** | Identifies large delete or update operations on Finance and Operations user records based on predefined thresholds. Default update threshold: **50**Default delete threshold: **10** | Deletions or modifications in Finance and Operations portal, under **Modules &gt; System Administration &gt; Users**Data source: `FinanceOperationsActivity_CL` | Impact |
| **F&O – Bank account change following network alias reassignment** | Identifies updates to bank account number by a user account which his alias was recently modified to a new value. | Changes in bank account number, in Finance and Operations portal, under **Workspaces &gt; Bank management &gt; All bank accounts** correlated with a relevant change in the user account to alias mapping.Data source: `FinanceOperationsActivity_CL` | Credential Access, Lateral Movement, Privilege Escalation |
| **F&O – Reverted bank account number modifications** | Identifies changes to bank account numbers in Finance & Operations, whereby a bank account number is modified but then subsequently reverted a short time later. | Changes in bank account number, in Finance and Operations portal, under **Workspaces &gt; Bank management &gt; All bank accounts**.Data source: `FinanceOperationsActivity_CL` | Impact |
| **F&O – Unusual sign-in activity using single factor authentication** | Identifies successful sign-in events to Finance & Operations and Lifecycle Services using single factor/password authentication. Sign-in events from tenants that aren't using MFA, coming from a Microsoft Entra ID trusted network location, or from geographic locations seen in the last 14 days are excluded.This detection uses logs ingested from Microsoft Entra ID and you must enable the [Microsoft Entra data connector](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#microsoft-entra-id). | Sign-ins to the monitored Finance and Operations environment.Data source: `Signinlogs` | Credential Access, Initial Access |
