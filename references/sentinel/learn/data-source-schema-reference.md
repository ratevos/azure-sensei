# Microsoft Sentinel data source schema reference

> Source: https://learn.microsoft.com/en-us/azure/sentinel/data-source-schema-reference  
> Microsoft doc last updated: unknown


This article lists supported Azure and third-party data source schemas, with links to their reference documentation.

## Azure data sources

| Type | Data source | Log Analytics tablename | Schema reference |
| --- | --- | --- | --- |
| **Azure** | Microsoft Entra ID | SigninEvents | [Microsoft Entra activity reports sign-in properties](https://learn.microsoft.com/en-us/en-us/graph/api/resources/signin#properties) |
| **Azure** | Microsoft Entra ID | AuditLogs | [Azure Monitor AuditLogs reference](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/auditlogs) |
| **Azure** | Microsoft Entra ID | AzureActivity | [Azure Monitor AzureActivity reference](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/azureactivity) |
| **Azure** | Office | OfficeActivity | Office 365 Management Activity API schemas: - [Common schema](https://learn.microsoft.com/en-us/en-us/office/office-365-management-api/office-365-management-activity-api-schema#common-schema)- [Exchange Admin schema](https://learn.microsoft.com/en-us/en-us/office/office-365-management-api/office-365-management-activity-api-schema#exchange-admin-schema)- [Exchange Mailbox schema](https://learn.microsoft.com/en-us/en-us/office/office-365-management-api/office-365-management-activity-api-schema#exchange-mailbox-schema)- [SharePoint Base schema](https://learn.microsoft.com/en-us/en-us/office/office-365-management-api/office-365-management-activity-api-schema#sharepoint-base-schema)- [SharePoint file operations](https://learn.microsoft.com/en-us/en-us/office/office-365-management-api/office-365-management-activity-api-schema#sharepoint-file-operations) |
| **Azure** | Azure Key Vault | AzureDiagnostics | [Azure Monitor AzureDiagnostics reference](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/azurediagnostics) |
| **Host** | Linux | Syslog | [Azure Monitor Syslog reference](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/syslog) |
| **Network** | IIS Logs | W3CIISLog | [Azure Monitor W3CIISLog reference](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/w3ciislog) |
| **Network** | VMinsights | VMConnection | [Azure Monitor VMConnection reference](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/vmconnection) |
| **Network** | Wire Data Solution | WireData | [Azure Monitor WireData reference](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/wiredata) |
| **Network** | NSG Flow Logs | AzureNetworkAnalytics | [Schema and data aggregation in Traffic Analytics](https://learn.microsoft.com/en-us/en-us/azure/network-watcher/traffic-analytics-schema) |

Note

For more information, see the entire [Azure Monitor data reference](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/).

## 3rd-party vendor data sources

The following table lists supported third-party vendors and their Syslog or Common Event Format (CEF)-mapping documentation for various supported log types, which contain CEF field mappings and sample logs for each category type.

| Type | Vendor | Product | Log Analytics tablename | CEF field-mapping reference |
| --- | --- | --- | --- | --- |
| **Network** | Palo Alto | PAN OS | CommonSecurityLog | [PAN-OS 9.0 Common Event Format Integration Guide](https://docs.paloaltonetworks.com/content/dam/techdocs/en_US/pdf/cef/pan-os-90-cef-configuration-guide.pdf) (search for *CEF- style Log Formats*) |
| **Network** | Check Point | ALL | CommonSecurityLog | [Log Fields Description](https://supportcenter.checkpoint.com/supportcenter/portal?eventSubmit_doGoviewsolutiondetails=&amp;solutionid=sk109795) |
| **Network** | Fortigate | ALL | CommonSecurityLog | [Log Schema Structure](https://docs.fortinet.com/document/fortigate/6.2.3/fortios-log-message-reference/738142/log-schema-structure) |
| **Network** | Barracuda | Web Application Firewall | CommonSecurityLog | [How to Configure Syslog and Other Logs](https://campus.barracuda.com/product/webapplicationfirewall/doc/4259935/how-to-configure-syslog-and-other-logs/) |
| **Network** | Cisco | ASA | CommonSecurityLog | [Cisco ASA Series Syslog Messages](https://www.cisco.com/c/en/us/td/docs/security/asa/syslog/b_syslog/about.html) |
| **Network** | Cisco | Firepower | CommonSecurityLog | [Cisco Firepower Threat Defense Syslog Messages](https://www.cisco.com/c/en/us/td/docs/security/firepower/Syslogs/b_fptd_syslog_guide.html) |
| **Network** | Cisco | Umbrella | Custom Logs Table | [Log Formats and Versioning](https://docs.umbrella.com/deployment-umbrella/docs/log-formats-and-versioning) |
| **Network** | Cisco | Meraki | CommonSecurityLog | [Syslog Event Types and Log Samples](https://documentation.meraki.com/zGeneral_Administration/Monitoring_and_Reporting/Syslog_Event_Types_and_Log_Samples) |
| **Network** | Zscaler | Nano Streaming Service (NSS) | CommonSecurityLog | [Formatting NSS Feeds](https://help.zscaler.com/zia/documentation-knowledgebase/analytics/nss/nss-feeds/formatting-nss-feeds) (Web, Firewall, DNS, and Tunnel logs only) |
| **Network** | F5 | BigIP LTM | CommonSecurityLog | [Event Messages and Attack Types](https://techdocs.f5.com/kb/en-us/products/big-ip_ltm/manuals/product/bigip-external-monitoring-implementations-13-0-0/15.html) |
| **Network** | F5 | BigIP ASM | CommonSecurityLog | [Logging Application Security Events](https://techdocs.f5.com/kb/en-us/products/big-ip_asm/manuals/product/asm-implementations-13-1-0/14.html) |
| **Network** | Citrix | Web App Firewall | CommonSecurityLog | [Common Event Format (CEF) Logging Support in the Application Firewall](https://support.citrix.com/article/CTX227310/netscaler-app-firewall-deployment-faq-and-guides) |
| **Host** | Symantec | Symantec Endpoint Protection Manager (SEPM) | CommonSecurityLog | [External Logging settings and log event severity levels for Endpoint Protection Manager](https://support.symantec.com/us/en/article.tech171741.html) |
| **Host** | Trend Micro | All | CommonSecurityLog | [Syslog Content Mapping - CEF](https://docs.trendmicro.com/en-us/enterprise/trend-micro-apex-central-2019-online-help/appendices/syslog-mapping-cef.aspx) |

Note

For more information, see also [CEF and CommonSecurityLog field mapping](https://learn.microsoft.com/en-us/azure/sentinel/cef-name-mapping).
