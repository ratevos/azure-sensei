# Data tables in the Microsoft Defender advanced hunting schema - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-schema-tables  
> Microsoft doc last updated: unknown


Important

Some information in this article relates to a prereleased product which may be substantially modified before it's commercially released. Microsoft makes no warranties, expressed or implied, with respect to the information provided here.

The [advanced hunting](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview) schema is made up of multiple tables that provide either event information or information about devices, alerts, identities, and other entity types. To effectively build queries that span multiple tables, you need to understand the tables and the columns in the advanced hunting schema.

Microsoft Sentinel also ingests data from some of these tables through data connectors. For more information, see [Stream data from Microsoft Defender XDR to Microsoft Sentinel in the Azure portal](https://learn.microsoft.com/en-us/en-us/azure/sentinel/connect-microsoft-365-defender).

## Get schema information

While constructing queries, use the built-in schema reference to quickly get the following information about each table in the schema:

- **Tables description**—type of data contained in the table and the source of that data.
- **Columns**—all the columns in the table.
- **Action types**—possible values in the `ActionType` column representing the event types supported by the table. This information is provided only for tables that contain event information.
- **Sample query**—example queries that feature how the table can be utilized.

### Access the schema reference

To quickly access the schema reference, select the **View reference** action next to the table name in the schema representation. You can also select **Schema reference** to search for a table.



## Learn the schema tables

The following reference lists all the tables in the schema. Each table name links to a page describing the column names for that table. Table and column names are also listed in Microsoft Defender as part of the schema representation on the advanced hunting screen.

| Table name | Description |
| --- | --- |
| **[AADSignInEventsBeta](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-aadsignineventsbeta-table)** | Microsoft Entra interactive and non-interactive sign-ins |
| **[AADSpnSignInEventsBeta](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-aadspnsignineventsbeta-table)** | Microsoft Entra service principal and managed identity sign-ins |
| **[AgentsInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-agentsinfo-table)** | Information about AI agents and their properties from various platforms |
| **[AlertEvidence](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-alertevidence-table)** | Files, IP addresses, URLs, users, or devices associated with alerts |
| **[AlertInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-alertinfo-table)** | Alerts from Microsoft Defender for Endpoint, Microsoft Defender for Office 365, Microsoft Defender for Cloud Apps, and Microsoft Defender for Identity, including severity information and threat categorization |
| **[BehaviorEntities](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-behaviorentities-table)** (Preview) | Entities (file, process, device, user, and others) that are involved in a behavior in Microsoft Defender for Cloud Apps (not available for GCC) and User and Entity Behavior Analytics (UEBA) |
| **[BehaviorInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-behaviorinfo-table)** (Preview) | Behaviors from Microsoft Defender for Cloud Apps (not available for GCC) and User and Entity Behavior Analytics (UEBA) |
| **[CallActivityEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-callactivityevents-table)** | Activities performed during Microsoft Teams calls in your organization |
| **[CampaignInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-campaigninfo-table)** (Preview) | Email campaigns identified by Microsoft Defender for Office 365 |
| **[CloudAppEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-cloudappevents-table)** | Events involving accounts and objects in Office 365 and other cloud apps and services |
| **[CloudAuditEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-cloudauditevents-table)** | Cloud audit events for various cloud platforms protected by the organization's Microsoft Defender for Cloud |
| **[CloudDnsEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-clouddnsevents-table)** | DNS activity events from cloud infrastructure environments |
| **[CloudKeyVaultEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-cloudkeyvaultevents-table)** (Preview) | Operations performed against Azure Key Vault resources |
| **[CloudPolicyEnforcementEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-cloudpolicyenforcementevents-table)** (Preview) | Policy enforcement evaluation decisions and metadata of security gating events for various cloud platforms protected by the organization's Microsoft Defender for Cloud |
| **[CloudProcessEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-cloudprocessevents-table)** (Preview) | Cloud process events for various cloud platforms protected by the organization's Microsoft Defender for Containers |
| **[CloudStorageAggregatedEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-cloudstorageaggregatedevents-table)** (Preview) | Cloud storage activity and related events |
| **[DataSecurityBehaviors](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-datasecuritybehaviors-table)** (Preview) | Insights about potentially suspicious user behaviors that violate user-defined or default policies configured in the Microsoft Purview suite of solutions |
| **[DataSecurityEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-datasecurityevents-table)** (Preview) | Information about user activities that violate user-defined or default policies in the Microsoft Purview suite of solutions |
| **[DeviceBaselineComplianceAssessment](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicebaselinecomplianceassessment-table)** (Preview) | Baseline compliance assessment snapshot, which indicates the status of various security configurations related to baseline profiles on devices |
| **[DeviceBaselineComplianceAssessmentKB](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicebaselinecomplianceassessmentkb-table)** (Preview) | Information about various security configurations used by baseline compliance to assess devices |
| **[DeviceBaselineComplianceProfiles](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicebaselinecomplianceprofiles-table)** (Preview) | Baseline profiles used for monitoring device baseline compliance |
| **[DeviceEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceevents-table)** | Multiple event types, including events triggered by security controls such as Microsoft Defender Antivirus and exploit protection |
| **[DeviceFileCertificateInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicefilecertificateinfo-table)** | Certificate information of signed files obtained from certificate verification events on endpoints |
| **[DeviceFileEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicefileevents-table)** | File creation, modification, and other file system events |
| **[DeviceImageLoadEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceimageloadevents-table)** | DLL loading events |
| **[DeviceInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceinfo-table)** | Machine information, including OS information |
| **[DeviceLogonEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicelogonevents-table)** | Sign-ins and other authentication events on devices |
| **[DeviceNetworkEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicenetworkevents-table)** | Network connection and related events |
| **[DeviceNetworkInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicenetworkinfo-table)** | Network properties of devices, including physical adapters, IP and MAC addresses, as well as connected networks and domains |
| **[DeviceProcessEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceprocessevents-table)** | Process creation and related events |
| **[DeviceRegistryEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-deviceregistryevents-table)** | Creation and modification of registry entries |
| **[DeviceTvmBrowserExtensions](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmbrowserextensions-table)** (Preview) | Browser extension installations found on devices from Microsoft Defender Vulnerability Management |
| **[DeviceTvmBrowserExtensionsKB](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmbrowserextensionskb-table)** (Preview) | Browser extension details and permission information used in the Microsoft Defender Vulnerability Management browser extensions page |
| **[DeviceTvmCertificateInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmcertificateinfo-table)** (Preview) | Certificate information for devices in the organization from Microsoft Defender Vulnerability Management |
| **[DeviceTvmHardwareFirmware](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmhardwarefirmware-table)** | Hardware and firmware information of devices as checked by Defender Vulnerability Management |
| **[DeviceTvmInfoGathering](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvminfogathering-table)** | Defender Vulnerability Management assessment events including configuration and attack surface area states |
| **[DeviceTvmInfoGatheringKB](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvminfogatheringkb-table)** | Metadata for assessment events collected in the `DeviceTvmInfogathering` table |
| **[DeviceTvmSecureConfigurationAssessment](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsecureconfigurationassessment-table)** | Microsoft Defender Vulnerability Management assessment events, indicating the status of various security configurations on devices |
| **[DeviceTvmSecureConfigurationAssessmentKB](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsecureconfigurationassessmentkb-table)** | Knowledge base of various security configurations used by Microsoft Defender Vulnerability Management to assess devices; includes mappings to various standards and benchmarks |
| **[DeviceTvmSoftwareEvidenceBeta](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwareevidencebeta-table)** | Evidence info about where a specific software was detected on a device |
| **[DeviceTvmSoftwareInventory](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwareinventory-table)** | Inventory of software installed on devices, including their version information and end-of-support status |
| **[DeviceTvmSoftwareVulnerabilities](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwarevulnerabilities-table)** | Software vulnerabilities found on devices and the list of available security updates that address each vulnerability |
| **[DeviceTvmSoftwareVulnerabilitiesKB](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-devicetvmsoftwarevulnerabilitieskb-table)** | Knowledge base of publicly disclosed vulnerabilities, including whether exploit code is publicly available |
| **[DisruptionAndResponseEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-disruptionandresponseevents-table)** (Preview) | [Automatic attack disruption](https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption) events in Microsoft Defender XDR |
| **[EmailAttachmentInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-emailattachmentinfo-table)** | Information about files attached to emails |
| **[EmailEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-emailevents-table)** | Microsoft 365 email events, including email delivery and blocking events |
| **[EmailPostDeliveryEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-emailpostdeliveryevents-table)** | Security events that occur post-delivery, after Microsoft 365 delivers the emails to the recipient mailbox |
| **[EmailUrlInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-emailurlinfo-table)** | Information about URLs on emails |
| **[EntraIdSignInEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-entraidsigninevents-table)** | Microsoft Entra interactive and non-interactive sign-ins |
| **[EntraIdSpnSignInEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-entraidspnsigninevents-table)** | Microsoft Entra service principal and managed identity sign-ins |
| **[ExposureGraphEdges](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-exposuregraphedges-table)** | Microsoft Security Exposure Management exposure graph edge information provides visibility into relationships between entities and assets in the graph |
| **[ExposureGraphNodes](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-exposuregraphnodes-table)** | Microsoft Security Exposure Management exposure graph node information, about organizational entities and their properties |
| **[FileMaliciousContentInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-filemaliciouscontentinfo-table)** (Preview) | Files that were processed by Microsoft Defender for Office 365 in SharePoint Online, OneDrive, and Microsoft Teams. |
| **[GraphAPIAuditEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-graphapiauditevents-table)** | Microsoft Entra ID API requests made to Microsoft Graph API for resources in the tenant |
| **[IdentityAccountInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-identityaccountinfo-table)** | Account information from various sources, including Microsoft Entra ID. This table also includes information and link to the identity that owns the account. |
| **[IdentityDirectoryEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-identitydirectoryevents-table)** | Events involving an on-premises domain controller running Active Directory (AD). This table covers a range of identity-related events and system events on the domain controller. |
| **[IdentityEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-identityevents-table)** (Preview) | Information about identity events obtained from other cloud identity service providers |
| **[IdentityInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-identityinfo-table)** | Account information from various sources, including Microsoft Entra ID |
| **[IdentityLogonEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-identitylogonevents-table)** | Authentication events on Active Directory and Microsoft online services |
| **[IdentityQueryEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-identityqueryevents-table)** | Queries for Active Directory objects, such as users, groups, devices, and domains |
| **[MessageContents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-messagecontents-table)** | Microsoft Teams message snippets and related message metadata |
| **[MessageEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-messageevents-table)** | Messages sent and received within your organization at the time of delivery |
| **[MessagePostDeliveryEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-messagepostdeliveryevents-table)** | Security events that occurred after the delivery of a Microsoft Teams message in your organization |
| **[MessageUrlInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-messageurlinfo-table)** | URLs sent through Microsoft Teams messages in your organization |
| **[OAuthAppInfo](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-oauthappinfo-table)** (Preview) | Microsoft 365-connected OAuth applications registered with Microsoft Entra ID and available in the Defender for Cloud Apps app governance capability |
| **[UrlClickEvents](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-urlclickevents-table)** | Safe Links clicks from email messages, Teams, and Office 365 apps |
