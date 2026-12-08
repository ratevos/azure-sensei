# Send Microsoft Entra ID data to Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-active-directory  
> Microsoft doc last updated: unknown


[Microsoft Entra ID](https://learn.microsoft.com/en-us/en-us/entra/fundamentals/what-is-entra) logs provide comprehensive information about users, applications, and networks accessing your Microsoft Entra tenant. This article explains the types of logs you can collect using the Microsoft Entra ID data connector, how to enable the connector to send data to Microsoft Sentinel, and how to find your data in Microsoft Sentinel.

## Prerequisites

- A Microsoft Entra Workload ID Premium license is required to stream **[AADRiskyServicePrincipals](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aadriskyserviceprincipals)** and **[AADServicePrincipalRiskEvents](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aadserviceprincipalriskevents)** logs to Microsoft Sentinel.
- A Microsoft Entra ID P1 or P2 license is required to ingest sign-in logs into Microsoft Sentinel. Any Microsoft Entra ID license (Free/O365/P1 or P2) is sufficient to ingest the other log types. Other per-gigabyte charges might apply for Azure Monitor (Log Analytics) and Microsoft Sentinel.
- Your user must be assigned the [Microsoft Sentinel Contributor](https://learn.microsoft.com/en-us/en-us/azure/role-based-access-control/built-in-roles#microsoft-sentinel-contributor) role on the workspace.
- Your user must have the [Security Administrator](https://learn.microsoft.com/en-us/en-us/azure/active-directory/roles/permissions-reference#security-administrator) role on the tenant you want to stream the logs from, or the equivalent permissions.
- Your user must have read and write permissions to the Microsoft Entra diagnostic settings in order to be able to see the connection status.

## Microsoft Entra ID data connector data types

This table lists the logs you can send from Microsoft Entra ID to Microsoft Sentinel using the Microsoft Entra ID data connector. Microsoft Sentinel stores these logs in the Log Analytics workspace linked to your Microsoft Sentinel workspace.

| **Log type** | **Description** | **Log schema** |
| --- | --- | --- |
| [**Audit logs**](https://learn.microsoft.com/en-us/en-us/azure/active-directory/reports-monitoring/concept-audit-logs) | System activity related to user and group management, managed applications, and directory activities. | [AuditLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/auditlogs) |
| [**Sign-in logs**](https://learn.microsoft.com/en-us/en-us/azure/active-directory/reports-monitoring/concept-all-sign-ins) | Interactive user sign-ins where a user provides an authentication factor. | [SigninLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/signinlogs) |
| [**Non-interactive user sign-in logs**](https://learn.microsoft.com/en-us/en-us/azure/active-directory/reports-monitoring/concept-all-sign-ins#non-interactive-user-sign-ins) | Sign-ins performed by a client on behalf of a user without any interaction or authentication factor from the user. | [AADNonInteractiveUserSignInLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aadnoninteractiveusersigninlogs) |
| [**Service principal sign-in logs**](https://learn.microsoft.com/en-us/en-us/azure/active-directory/reports-monitoring/concept-all-sign-ins#service-principal-sign-ins) | Sign-ins by apps and service principals that don't involve any user. In these sign-ins, the app or service provides a credential on its own behalf to authenticate or access resources. | [AADServicePrincipalSignInLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aadserviceprincipalsigninlogs) |
| [**Managed Identity sign-in logs**](https://learn.microsoft.com/en-us/en-us/azure/active-directory/reports-monitoring/concept-all-sign-ins#managed-identity-for-azure-resources-sign-ins) | Sign-ins by Azure resources that have secrets managed by Azure. For more information, see [What are managed identities for Azure resources?](https://learn.microsoft.com/en-us/en-us/azure/active-directory/managed-identities-azure-resources/overview) | [AADManagedIdentitySignInLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aadmanagedidentitysigninlogs) |
| [**AD FS sign-in logs**](https://learn.microsoft.com/en-us/en-us/entra/identity/monitoring-health/concept-usage-insights-report#ad-fs-application-activity) | Sign-ins performed through Active Directory Federation Services (AD FS). | [ADFSSignInLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/adfssigninlogs) |
| [**Enriched Office 365 audit logs**](https://learn.microsoft.com/en-us/en-us/entra/global-secure-access/how-to-view-enriched-logs) | Security events related to Microsoft 365 apps. | [EnrichedOffice365AuditLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/enrichedmicrosoft365auditlogs) |
| [**Provisioning logs**](https://learn.microsoft.com/en-us/en-us/azure/active-directory/reports-monitoring/concept-provisioning-logs) | System activity information about users, groups, and roles provisioned by the Microsoft Entra provisioning service. | [AADProvisioningLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aadprovisioninglogs) |
| [**Microsoft Graph activity logs**](https://learn.microsoft.com/en-us/en-us/graph/microsoft-graph-activity-logs-overview) | HTTP requests accessing your tenant’s resources through the Microsoft Graph API. | [MicrosoftGraphActivityLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/microsoftgraphactivitylogs) |
| [**Network access traffic logs**](https://learn.microsoft.com/en-us/en-us/entra/global-secure-access/how-to-view-traffic-logs) | Network access traffic and activities. | [NetworkAccessTraffic](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/networkaccesstraffic) |
| [**Remote network health logs**](https://learn.microsoft.com/en-us/en-us/entra/global-secure-access/how-to-remote-network-health-logs?tabs=microsoft-entra-admin-center) | Insights into the health of remote networks. | [RemoteNetworkHealthLogs](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/remotenetworkhealthlogs) |
| [**User risk events**](https://learn.microsoft.com/en-us/en-us/entra/id-protection/howto-identity-protection-investigate-risk?branch=main#risk-detections-report) | User risk events generated by Microsoft Entra ID Protection. | [AADUserRiskEvents](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aaduserriskevents) |
| [**Risky users**](https://learn.microsoft.com/en-us/en-us/entra/id-protection/howto-identity-protection-investigate-risk#risky-users-rport) | Risky users logged by Microsoft Entra ID Protection. | [AADRiskyUsers](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aadriskyusers) |
| [**Risky service principals**](https://learn.microsoft.com/en-us/en-us/entra/id-protection/howto-identity-protection-investigate-risk?branh=main#risk-detections-report) | Information about service principals flagged as risky by Microsoft Entra ID Protection. | [AADRiskyServicePrincipals](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aadriskyserviceprincipals) |
| [**Service principal risk events**](https://learn.microsoft.com/en-us/en-us/entra/id-protection/howto-identity-protection-investigate-risk#risy-users-report) | Risk detections associated with service principals logged by Microsoft Entra ID Protection. | [AADServicePrincipalRiskEvents](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/aadserviceprincipalriskevents) |

Important

Some of the available log types are currently in **PREVIEW**. See the [Supplemental Terms of Use for Microsoft Azure Previews](https://azure.microsoft.com/support/legal/preview-supplemental-terms/) for other legal terms that apply to Azure features that are in beta, preview, or otherwise not yet released into general availability.

Note

For information about feature availability in US Government clouds, see the Microsoft Sentinel tables in [Cloud feature availability for US Government customers](https://learn.microsoft.com/en-us/en-us/azure/security/fundamentals/feature-availability).

## Enable the Microsoft Entra ID data connector

To enable the Microsoft Entra ID data connector, follow the steps in [Enable a data connector](https://learn.microsoft.com/en-us/azure/sentinel/configure-data-connector#enable-a-data-connector).

## Install the Microsoft Entra ID solution (optional)

Install the solution for **Microsoft Entra ID** from the **Content Hub** in Microsoft Sentinel to get prebuilt workbooks, analytics rules, playbooks, and more. For more information, see [Discover and manage Microsoft Sentinel out-of-the-box content](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-deploy).
