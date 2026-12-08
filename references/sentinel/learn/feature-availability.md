# Microsoft Sentinel feature support for Azure commercial/other clouds

> Source: https://learn.microsoft.com/en-us/azure/sentinel/feature-availability  
> Microsoft doc last updated: unknown


This article describes the features available in Microsoft Sentinel across different Azure environments. Features are listed as GA (generally available), public preview, or shown as not available.

Note

These lists and tables do not include feature or bundle availability in the Azure Government Secret or Azure Government Top Secret clouds. For more information about specific availability for air-gapped clouds, please contact your account team.

Important

Microsoft Sentinel was retired in Azure operated by 21Vianet on August 18, 2026, as described in the [announcement posted by 21Vianet](https://aka.ms/sentinelretirementinchina). Microsoft Sentinel is no longer available in this region.

We recommend that customers work with their account representatives for Microsoft Azure operated by 21Vianet to assess the impact of this retirement on their own operations.

## Experience in the Defender portal

Microsoft Sentinel is also available in the [Microsoft Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-sentinel-defender-portal). In the Defender portal, all features in general availability are available in commercial, GCC, GCC High and DoD clouds. Features still in preview are available only in the commercial cloud.

For more information, see [Microsoft Defender XDR for US Government customers](https://learn.microsoft.com/en-us/en-us/defender-xdr/usgov).

## Analytics

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Analytics rules health](https://learn.microsoft.com/en-us/azure/sentinel/monitor-analytics-rule-integrity) | Public preview | Yes | Yes |
| [MITRE ATT&CK dashboard](https://learn.microsoft.com/en-us/azure/sentinel/mitre-coverage) | Public preview | Yes | Yes |
| [NRT rules](https://learn.microsoft.com/en-us/azure/sentinel/near-real-time-rules) | GA | Yes | Yes |
| [Recommendations](https://learn.microsoft.com/en-us/azure/sentinel/detection-tuning) | Public preview | Yes | Yes |
| [Scheduled](https://learn.microsoft.com/en-us/azure/sentinel/detect-threats-built-in) and [Microsoft rules](https://learn.microsoft.com/en-us/azure/sentinel/create-incidents-from-alerts) | GA | Yes | Yes |

## Content and content management

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Content hub](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions) and [solutions](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-catalog) | GA | Yes | Yes |
| [Repositories](https://learn.microsoft.com/en-us/azure/sentinel/ci-cd?tabs=github) | Public preview | Yes | No |
| [Workbooks](https://learn.microsoft.com/en-us/azure/sentinel/monitor-your-data) | GA | Yes | Yes |

## Data collection

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Amazon Web Services](https://learn.microsoft.com/en-us/azure/sentinel/connect-aws?tabs=ct) | GA | Yes | Yes |
| [Amazon Web Services S3](https://learn.microsoft.com/en-us/azure/sentinel/connect-aws?tabs=s3) | GA | Yes | Yes |
| [Microsoft Entra ID](https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-active-directory) | GA | Yes | Yes |
| [Microsoft Entra ID Protection](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-api-based) | GA | Yes | Yes |
| [Azure Activity](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#azure-activity) | GA | Yes | Yes |
| [Azure DDoS Protection](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-diagnostic-setting-based) | GA | Yes | Yes |
| [Azure Firewall](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#azure-firewall) | GA | Yes | Yes |
| [Azure Information Protection (Preview)](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#microsoft-purview-information-protection) | Deprecated | No | No |
| [Azure Key Vault](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#azure-key-vault) | Public preview | Yes | Yes |
| [Azure Kubernetes Service (AKS)](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#azure-kubernetes-service-aks) | Public preview | Yes | Yes |
| [Azure SQL Databases](https://techcommunity.microsoft.com/t5/microsoft-sentinel-blog/azure-sentinel-sql-solution-query-deep-dive/ba-p/2597961) | GA | Yes | Yes |
| [Azure Web Application Firewall (WAF)](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#azure-web-application-firewall-waf) | GA | Yes | Yes |
| [Cisco ASA](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#cisco-asaftd-via-ama) | GA | Yes | Yes |
| [Codeless Connectors Platform](https://learn.microsoft.com/en-us/azure/sentinel/isv/create-codeless-connector?tabs=deploy-via-arm-template,connect-via-the-azure-portal) | Public preview | Yes | Yes |
| [Common Event Format (CEF)](https://learn.microsoft.com/en-us/azure/sentinel/connect-common-event-format) | GA | Yes | Yes |
| [Common Event Format (CEF) via AMA](https://learn.microsoft.com/en-us/azure/sentinel/connect-cef-syslog-ama) | GA | Yes | Yes |
| [DNS](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#dns) | Public preview | Yes | No |
| [GCP Pub/Sub Audit Logs](https://learn.microsoft.com/en-us/azure/sentinel/connect-google-cloud-platform) | Public preview | Yes | Yes |
| [Microsoft Defender XDR](https://learn.microsoft.com/en-us/azure/sentinel/connect-microsoft-365-defender?tabs=MDE) | GA | Yes | Yes |
| [Microsoft Purview Insider Risk Management (Preview)](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-catalog#domain-solutions) | Public preview | Yes | Yes |
| [Microsoft Defender for Cloud](https://learn.microsoft.com/en-us/azure/sentinel/connect-defender-for-cloud) | GA | Yes | Yes |
| [Microsoft Defender for IoT](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-api-based) | GA | Yes | Yes |
| [Microsoft Power BI (Preview)](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#microsoft-powerbi) | Public preview | Yes | Yes |
| [Microsoft Project (Preview)](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#microsoft-project) | Public preview | Yes | Yes |
| [Microsoft Purview (Preview)](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-diagnostic-setting-based) | Public preview | Yes | No |
| [Microsoft Purview Information Protection](https://learn.microsoft.com/en-us/azure/sentinel/connect-microsoft-purview) | Public preview | Yes | No |
| [Microsoft Sentinel solution for Microsoft Business Apps](https://learn.microsoft.com/en-us/azure/sentinel/business-applications/solution-overview) | GA | Yes | Yes |
| [Office 365](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-api-based) | GA | Yes | Yes |
| [Summary rules](https://learn.microsoft.com/en-us/azure/sentinel/summary-rules) | GA | Yes | No |
| [Syslog](https://learn.microsoft.com/en-us/azure/sentinel/connect-syslog) | GA | Yes | Yes |
| [Syslog via AMA](https://learn.microsoft.com/en-us/azure/sentinel/connect-cef-syslog-ama) | GA | Yes | Yes |
| [Windows DNS Events via AMA](https://learn.microsoft.com/en-us/azure/sentinel/connect-dns-ama) | GA | Yes | Yes |
| [Windows Firewall](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#windows-firewall) | GA | Yes | Yes |
| [Windows Forwarded Events](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-windows-based) | GA | Yes | Yes |
| [Windows Security Events via AMA](https://learn.microsoft.com/en-us/azure/sentinel/connect-services-windows-based) | GA | Yes | Yes |

## Hunting

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Bookmarks](https://learn.microsoft.com/en-us/azure/sentinel/bookmarks) | GA | Yes | Yes |
| [Hunts](https://learn.microsoft.com/en-us/azure/sentinel/hunts) | Public preview | Yes | No |
| [Livestream](https://learn.microsoft.com/en-us/azure/sentinel/livestream) | GA | Yes | Yes |
| [Queries](https://learn.microsoft.com/en-us/azure/sentinel/hunts) | GA | Yes | Yes |
| [Restore historical data](https://learn.microsoft.com/en-us/azure/sentinel/restore) | GA | Yes | Yes |
| [Search large datasets](https://learn.microsoft.com/en-us/azure/sentinel/search-jobs) | GA | Yes | Yes |

## Incidents

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Add entities to threat intelligence](https://learn.microsoft.com/en-us/azure/sentinel/add-entity-to-threat-intelligence?tabs=incidents) | Public preview | Yes | Yes |
| [Advanced and/or conditions](https://learn.microsoft.com/en-us/azure/sentinel/add-advanced-conditions-to-automation-rules) | GA | Yes | Yes |
| [Automation rules](https://learn.microsoft.com/en-us/azure/sentinel/automate-incident-handling-with-automation-rules) | GA | Yes | Yes |
| [Automation rules health](https://learn.microsoft.com/en-us/azure/sentinel/monitor-automation-health) | Public preview | Yes | Yes |
| [Create incidents manually](https://learn.microsoft.com/en-us/azure/sentinel/create-incident-manually) | GA | Yes | Yes |
| [Cross-tenant/Cross-workspace incidents view](https://learn.microsoft.com/en-us/azure/sentinel/multiple-workspace-view) | GA | Yes | Yes |
| [Incident advanced search](https://learn.microsoft.com/en-us/azure/sentinel/investigate-cases#search-for-incidents) | GA | Yes | Yes |
| [Incident tasks](https://learn.microsoft.com/en-us/azure/sentinel/incident-tasks) | GA | Yes | Yes |
| [Microsoft Defender XDR incident integration](https://learn.microsoft.com/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration#working-with-microsoft-defender-xdr-incidents-in-microsoft-sentinel-and-bi-directional-sync) | GA | Yes | Yes |
| [Microsoft Teams integrations](https://learn.microsoft.com/en-us/azure/sentinel/collaborate-in-microsoft-teams) | Public preview | Yes | Yes |
| [Playbook template gallery](https://learn.microsoft.com/en-us/azure/sentinel/use-playbook-templates) | Public preview | Yes | Yes |
| [Run playbooks on entities](https://learn.microsoft.com/en-us/azure/sentinel/respond-threats-during-investigation) | GA | Yes | Yes |
| [Run playbooks on incidents](https://learn.microsoft.com/en-us/azure/sentinel/automate-responses-with-playbooks) | GA | Yes | Yes |
| [SOC incident audit metrics](https://learn.microsoft.com/en-us/azure/sentinel/manage-soc-with-incident-metrics) | GA | Yes | Yes |

## Machine Learning

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Anomalous RDP login detection - built-in ML detection](https://learn.microsoft.com/en-us/azure/sentinel/configure-connector-login-detection) | Public preview | Yes | Yes |
| [Anomalous SSH login detection - built-in ML detection](https://learn.microsoft.com/en-us/azure/sentinel/connect-syslog#configure-the-syslog-connector-for-anomalous-ssh-login-detection) | Public preview | Yes | Yes |
| [Fusion](https://learn.microsoft.com/en-us/azure/sentinel/fusion) - advanced multistage attack detections ^1^ | GA | Yes | Yes |

^1^ Partially GA: The ability to disable specific findings from vulnerability scans is in public preview.

## Managing Microsoft Sentinel

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Workspace manager](https://learn.microsoft.com/en-us/azure/sentinel/workspace-manager) | Public preview | Yes | Yes |
| [SIEM migration experience](https://learn.microsoft.com/en-us/azure/sentinel/siem-migration) | GA | Yes | No |

## Normalization

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Advanced Security Information Model (ASIM)](https://learn.microsoft.com/en-us/azure/sentinel/normalization) | Public preview | Yes | Yes |

## Notebooks

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Notebooks](https://learn.microsoft.com/en-us/azure/sentinel/notebooks) | GA | Yes | Yes |
| [Notebook integration with Azure Synapse](https://learn.microsoft.com/en-us/azure/sentinel/notebooks-with-synapse) | Public preview | Yes | Yes |

## SOC optimizations

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [SOC optimizations](https://learn.microsoft.com/en-us/azure/sentinel/soc-optimization/soc-optimization-access) | Supported for production use | Yes | No |

## SAP

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Threat protection for SAP](https://learn.microsoft.com/en-us/azure/sentinel/sap/deployment-overview) | GA | Yes | Yes |
| [Agentless data connector](https://learn.microsoft.com/en-us/azure/sentinel/sap/deployment-overview#data-connector) | Limited preview | Yes | No |

## Threat intelligence support

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [GeoLocation and WhoIs data enrichment](https://learn.microsoft.com/en-us/azure/sentinel/work-with-threat-indicators) | Public preview | Yes | No |
| [Import TI from flat file](https://learn.microsoft.com/en-us/azure/sentinel/indicators-bulk-file-import) | Public preview | Yes | Yes |
| [Threat Intelligence Platform data connector](https://learn.microsoft.com/en-us/azure/sentinel/understand-threat-intelligence) | Public preview | Yes | Yes |
| [Threat Intelligence Research page](https://techcommunity.microsoft.com/t5/microsoft-sentinel-blog/what-s-new-threat-intelligence-menu-item-in-public-preview/ba-p/1646597) | GA | Yes | Yes |
| [Threat Intelligence - TAXII data connector](https://learn.microsoft.com/en-us/azure/sentinel/understand-threat-intelligence) | GA | Yes | Yes |
| [Microsoft Defender for Threat Intelligence connector](https://learn.microsoft.com/en-us/azure/sentinel/connect-mdti-data-connector) | Public preview | Yes | Yes |
| [Microsoft Defender Threat intelligence matching analytics](https://learn.microsoft.com/en-us/azure/sentinel/use-matching-analytics-to-detect-threats) | Public preview | Yes | No |
| [Threat Intelligence workbook](https://learn.microsoft.com/en-us/en-us/azure/architecture/example-scenario/data/sentinel-threat-intelligence) | GA | Yes | Yes |
| [URL detonation](https://techcommunity.microsoft.com/t5/microsoft-sentinel-blog/using-the-new-built-in-url-detonation-in-azure-sentinel/ba-p/996229) | Public preview | Yes | No |
| [Threat Intelligence Upload Indicators API](https://learn.microsoft.com/en-us/azure/sentinel/connect-threat-intelligence-upload-api) | Public preview | Yes | Yes |

## UEBA

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Active Directory sync via MDI](https://learn.microsoft.com/en-us/azure/sentinel/enable-entity-behavior-analytics#access-ueba-from-ueba-tab) | Public preview | Yes | Yes |
| [Azure resource entity pages](https://learn.microsoft.com/en-us/azure/sentinel/entity-pages) | Public preview | Yes | Yes |
| [Entity insights](https://learn.microsoft.com/en-us/azure/sentinel/identify-threats-with-entity-behavior-analytics) | GA | Yes | Yes |
| [Entity pages](https://learn.microsoft.com/en-us/azure/sentinel/entity-pages) | GA | Yes | Yes |
| [Identity info table data ingestion](https://learn.microsoft.com/en-us/azure/sentinel/investigate-with-ueba) | GA | Yes | Yes |
| [IoT device entity page](https://learn.microsoft.com/en-us/en-us/azure/defender-for-iot/organizations/iot-advanced-threat-monitoring#investigate-further-with-iot-device-entities) | Public preview | Yes | Yes |
| [Peer/Blast radius enrichments](https://learn.microsoft.com/en-us/azure/sentinel/identify-threats-with-entity-behavior-analytics#how-ueba-works) | Public preview | Yes | No |
| [SOC-ML anomalies](https://learn.microsoft.com/en-us/azure/sentinel/soc-ml-anomalies#what-are-customizable-anomalies) | GA | Yes | Yes |
| [UEBA anomalies](https://learn.microsoft.com/en-us/azure/sentinel/soc-ml-anomalies#ueba-anomalies) | GA | Yes | Yes |
| [UEBA enrichments\insights](https://learn.microsoft.com/en-us/azure/sentinel/investigate-with-ueba) | GA | Yes | Yes |

## Watchlists

| Feature | Feature stage | Azure commercial | Azure Government |
| --- | --- | --- | --- |
| [Large watchlists from Azure Storage](https://learn.microsoft.com/en-us/azure/sentinel/watchlists) | Public preview | Yes | Yes |
| [Watchlists](https://learn.microsoft.com/en-us/azure/sentinel/watchlists) | GA | Yes | Yes |
| [Watchlist templates](https://learn.microsoft.com/en-us/azure/sentinel/watchlist-schemas) | Public preview | Yes | Yes |
