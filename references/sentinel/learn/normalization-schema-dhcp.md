# The Advanced Security Information Model (ASIM) DHCP normalization schema reference

> Source: https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-dhcp  
> Microsoft doc last updated: unknown


The DHCP information model is used to describe events reported by a DHCP server, and is used by Microsoft Sentinel to enable source-agnostic analytics.

For more information, see [Normalization and the Advanced Security Information Model (ASIM)](https://learn.microsoft.com/en-us/azure/sentinel/normalization).

## Parsers

For more information about ASIM parsers, see the [ASIM parsers overview](https://learn.microsoft.com/en-us/azure/sentinel/normalization-parsers-overview).

### Filtering parser parameters

The DHCP parsers support [filtering parameters](https://learn.microsoft.com/en-us/azure/sentinel/normalization-about-parsers#optimizing-parsing-using-parameters). While these parameters are optional, they can improve your query performance.

The following filtering parameters are available:

| Name | Type | Description |
| --- | --- | --- |
| **starttime** | datetime | Filter only DHCP events that occurred at or after this time. This parameter filters on the `TimeGenerated` field, which is the standard designator for the time of the event, regardless of the parser-specific mapping of the EventStartTime and EventEndTime fields. |
| **endtime** | datetime | Filter only DHCP events that occurred at or before this time. This parameter filters on the `TimeGenerated` field, which is the standard designator for the time of the event, regardless of the parser-specific mapping of the EventStartTime and EventEndTime fields. |
| **srcipaddr\_has\_any\_prefix** | dynamic | Filter only DHCP events where the source IP address prefix matches any of the listed values. Prefixes should end with a `.`, for example: `10.0.`. |
| **srchostname\_has\_any** | dynamic | Filter only DHCP events where the source hostname has any of the listed values. |
| **srcusername\_has\_any** | dynamic | Filter only DHCP events where the source username has any of the listed values. |
| **eventresult** | string | Filter only DHCP events with a specific event result. Use `*` to include all results. |

For example, to filter only DHCP events from a specific IP address range in the last day, use:

```kusto
_Im_DhcpEvent (srcipaddr_has_any_prefix=dynamic(['10.0.']), starttime = ago(1d), endtime=now())
```

## Schema overview

The ASIM DHCP schema represents DHCP server activity, including serving requests for DHCP IP address leased from client systems and updating a DNS server with the leases granted.

The most important fields in a DHCP event are SrcIpAddr and SrcHostname, which the DHCP server binds by granting the lease, and are aliased by IpAddr and Hostname fields respectively. The SrcMacAddr field is also important as it represents the client machine used when an IP address isn't leased.

A DHCP server may reject a client, either due to the security concerns, or because of network saturation. It may also quarantine a client by leasing to it an IP address that would connect it to a limited network. The [EventResult](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventresult), [EventResultDetails](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventresultdetails) and [DvcAction](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcaction) fields provide information about the DHCP server response and action.

A lease's duration is stored in the DhcpLeaseDuration field.

## Schema details

ASIM is aligned with the [Open Source Security Events Metadata (OSSEM)](https://github.com/OTRF/OSSEM) project.

OSSEM doesn't have a DHCP schema comparable to the ASIM DHCP schema.

### Common ASIM fields

Important

Fields common to all schemas are described in detail in the [ASIM Common Fields](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields) article.

#### Common Fields with specific guidelines

The following list mentions fields that have specific guidelines for DHCP events:

| **Field** | **Class** | **Type** | **Description** |
| --- | --- | --- | --- |
| **EventType** | Mandatory | Enumerated | Indicate the operation reported by the record.  Possible values are `Assign`, `Renew`, `Release`, and `DNS Update`. Example: `Assign` |
| **EventSchemaVersion** | Mandatory | SchemaVersion (String) | The version of the schema documented here is **1.0.0**. |
| **EventSchema** | Mandatory | String | The name of the schema documented here's **DhcpEvent**. |
| **Dvc** fields | - | - | For DHCP events, device fields refer to the system that reports the DHCP event. |

#### All common fields

Fields that appear in the table are common to all ASIM schemas. Any guideline specified above overrides the general guidelines for the field. For example, a field might be optional in general, but mandatory for a specific schema. For more information on each field, see the [ASIM Common Fields](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields) article.

| **Class** | **Fields** |
| --- | --- |
| Mandatory | - [EventCount](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventcount) - [EventStartTime](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventstarttime) - [EventEndTime](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventendtime) - [EventType](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventtype)- [EventResult](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventresult) - [EventProduct](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventproduct) - [EventVendor](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventvendor) - [EventSchema](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventschema) - [EventSchemaVersion](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventschemaversion) - [Dvc](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvc) |
| Recommended | - [EventResultDetails](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventresultdetails)- [EventSeverity](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventseverity)- [EventUid](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventuid) - [DvcIpAddr](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcipaddr) - [DvcHostname](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvchostname) - [DvcDomain](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcdomain)- [DvcDomainType](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcdomaintype)- [DvcFQDN](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcfqdn)- [DvcId](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcid)- [DvcIdType](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcidtype)- [DvcAction](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcaction) |
| Optional | - [EventMessage](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventmessage) - [EventSubType](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventsubtype)- [EventOriginalUid](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventoriginaluid)- [EventOriginalType](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventoriginaltype)- [EventOriginalSubType](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventoriginalsubtype)- [EventOriginalResultDetails](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventoriginalresultdetails) - [EventOriginalSeverity](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventoriginalseverity) - [EventProductVersion](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventproductversion) - [EventReportUrl](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventreporturl) - [EventOwner](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#eventowner)- [DvcZone](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvczone)- [DvcMacAddr](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcmacaddr)- [DvcOs](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcos)- [DvcOsVersion](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvchostname)- [DvcOriginalAction](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcoriginalaction)- [DvcInterface](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcinterface)- [AdditionalFields](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#additionalfields)- [DvcDescription](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcdescription)- [DvcScopeId](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcscopeid)- [DvcScope](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#dvcscope) |

### DHCP-specific fields

| **Field** | **Class** | **Type** | **Notes** |
| --- | --- | --- | --- |
| **DhcpLeaseDuration** | Optional | Integer | The length of the lease granted to a client, in seconds. |
| **DhcpSessionId** | Optional | string | The session identifier as reported by the reporting device. For the Windows DHCP server, set this to the TransactionID field. Example: `2099570186` |
| **SessionId** | Alias | String | Alias to DhcpSessionId |
| **DhcpSessionDuration** | Optional | Integer | The amount of time, in milliseconds, for the completion of the DHCP session.Example: `1500` |
| **Duration** | Alias |  | Alias to DhcpSessionDuration |
| **DhcpSrcDHCId** | Optional | String | The DHCP client ID, as defined by [RFC4701](https://datatracker.ietf.org/doc/html/rfc4701) |
| **DhcpCircuitId** | Optional | String | The DHCP circuit ID, as defined by [RFC3046](https://datatracker.ietf.org/doc/html/rfc3046) |
| **DhcpSubscriberId** | Optional | String | The DHCP subscriber ID, as defined by [RFC3993](https://datatracker.ietf.org/doc/html/rfc3993) |
| **DhcpVendorClassId** | Optional | String | The DHCP Vendor Class Id, as defined by [RFC3925](https://datatracker.ietf.org/doc/html/rfc3925). |
| **DhcpVendorClass** | Optional | String | The DHCP Vendor Class, as defined by [RFC3925](https://datatracker.ietf.org/doc/html/rfc3925). |
| **DhcpUserClassId** | Optional | String | The DHCP User Class ID, as defined by [RFC3004](https://datatracker.ietf.org/doc/html/rfc3004). |
| **DhcpUserClass** | Optional | String | The DHCP User Class, as defined by [RFC3004](https://datatracker.ietf.org/doc/html/rfc3004). |
| **RequestedIpAddr** | Optional | IP Address | The IP address requested by the DHCP client, when available.Example: `192.168.12.3` |

### Source system fields

The source system is the system that requests a DHCP lease

| **Field** | **Class** | **Type** | **Notes** |
| --- | --- | --- | --- |
| **Src** | Alias | String | A unique identifier of the source device. This field might alias the SrcDvcId, SrcHostname, or SrcIpAddr fields. Example: `192.168.12.1` |
| **SrcIpAddr** | Mandatory | IP Address | The IP address assigned to the client by the DHCP server.Example: `192.168.12.1` |
| **IpAddr** | Alias |  | Alias for SrcIpAddr |
| **SrcHostname** | Mandatory | Hostname (String) | The hostname of the device requesting the DHCP lease. If no device name is available, store the relevant IP address in this field.Example: `DESKTOP-1282V4D` |
| **Hostname** | Alias |  | Alias for SrcHostname |
| **SrcDomain** | Recommended | Domain (String) | The domain of the source device.Example: `Contoso` |
| **SrcDomainType** | Conditional | Enumerated | The type of SrcDomain, if known. Possible values include:- `Windows` (such as: `contoso`)- `FQDN` (such as: `microsoft.com`)Required if SrcDomain is used. |
| **SrcFQDN** | Optional | FQDN (String) | The source device hostname, including domain information when available. **Note**: This field supports both traditional FQDN format and Windows domain\hostname format. The SrcDomainType field reflects the format used. Example: `Contoso\DESKTOP-1282V4D` |
| **SrcDvcId** | Optional | String | The ID of the source device as reported in the record.For example: `ac7e9755-8eae-4ffc-8a02-50ed7a2216c3` |
| **SrcDvcScopeId** | Optional | String | The cloud platform scope ID the device belongs to. **SrcDvcScopeId** map to a subscription ID on Azure and to an account ID on AWS. |
| **SrcDvcScope** | Optional | String | The cloud platform scope the device belongs to. **SrcDvcScope** map to a subscription ID on Azure and to an account ID on AWS. |
| **SrcDvcIdType** | Conditional | Enumerated | The type of SrcDvcId, if known. Possible values include: - `AzureResourceId`- `MDEid`If multiple IDs are available, use the first one from the list above, and store the others in the **SrcDvcAzureResourceId** and **SrcDvcMDEid**, respectively.**Note**: This field is required if SrcDvcId is used. |
| **SrcDeviceType** | Optional | Enumerated | The type of the source device. Possible values include:- `Computer`- `Mobile Device`- `IOT Device`- `Other` |
| **SrcDescription** | Optional | String | A descriptive text associated with the device. For example: `Primary Domain Controller`. |
| **SrcGeoCountry** | Optional | Country | The country/region associated with the source IP address.Example: `USA` |
| **SrcGeoRegion** | Optional | Region | The region associated with the source IP address.Example: `Vermont` |
| **SrcGeoCity** | Optional | City | The city associated with the source IP address.Example: `Burlington` |
| **SrcGeoLatitude** | Optional | Latitude | The latitude of the geographical coordinate associated with the source IP address.Example: `44.475833` |
| **SrcGeoLongitude** | Optional | Longitude | The longitude of the geographical coordinate associated with the source IP address.Example: `73.211944` |
| **SrcRiskLevel** | Optional | Integer | The risk level associated with the source. The value should be adjusted to a range of `0` to `100`, with `0` for benign and `100` for a high risk.Example: `90` |
| **SrcOriginalRiskLevel** | Optional | String | The risk level associated with the source, as reported by the reporting device. Example: `Suspicious` |
| **SrcPortNumber** | Optional | Integer | The IP port from which the connection originated. Might not be relevant for a session comprising multiple connections.Example: `2335` |

### Source user fields

| **Field** | **Class** | **Type** | **Notes** |
| --- | --- | --- | --- |
| **SrcUserId** | Optional | String | A machine-readable, alphanumeric, unique representation of the source user. For more information, and for alternative fields for additional IDs, see [The User entity](https://learn.microsoft.com/en-us/azure/sentinel/normalization-entity-user). Example: `S-1-12-1-4141952679-1282074057-627758481-2916039507` |
| **SrcUserIdType** | Conditional | UserIdType | The type of the ID stored in the SrcUserId field. For more information and list of allowed values, see [UserIdType](https://learn.microsoft.com/en-us/azure/sentinel/normalization-entity-user#useridtype) in the [Schema Overview article](https://learn.microsoft.com/en-us/azure/sentinel/normalization-about-schemas). |
| **SrcUsername** | Optional | Username (String) | The source username, including domain information when available. For more information, see [The User entity](https://learn.microsoft.com/en-us/azure/sentinel/normalization-entity-user).Example: `AlbertE` |
| **User** | Alias |  | Alias for SrcUsername |
| **SrcUsernameType** | Conditional | UsernameType | Specifies the type of the user name stored in the SrcUsername field. For more information, and list of allowed values, see [UsernameType](https://learn.microsoft.com/en-us/azure/sentinel/normalization-entity-user#usernametype) in the [Schema Overview article](https://learn.microsoft.com/en-us/azure/sentinel/normalization-about-schemas). Example: `Windows` |
| **SrcUserType** | Optional | UserType | The type of the source user. For more information, and list of allowed values, see [UserType](https://learn.microsoft.com/en-us/azure/sentinel/normalization-entity-user#usertype) in the [Schema Overview article](https://learn.microsoft.com/en-us/azure/sentinel/normalization-about-schemas).For example: `Guest` |
| **SrcOriginalUserType** | Optional | String | The original source user type, if provided by the source. |
| **SrcMacAddr** | Mandatory | Mac Address | The MAC address of the client requesting a DHCP lease. **Note**: The Windows DHCP server logs MAC address in a nonstandard way, omitting the colons, which should be inserted by the parser.Example: `06:10:9f:eb:8f:14` |
| **SrcUserScope** | Optional | String | The scope, such as Microsoft Entra tenant, in which SrcUserId and SrcUsername are defined. or more information and list of allowed values, see [UserScope](https://learn.microsoft.com/en-us/azure/sentinel/normalization-entity-user#userscope) in the [Schema Overview article](https://learn.microsoft.com/en-us/azure/sentinel/normalization-about-schemas). |
| **SrcUserScopeId** | Optional | String | The scope ID, such as Microsoft Entra Directory ID, in which SrcUserId and SrcUsername are defined. for more information and list of allowed values, see [UserScopeId](https://learn.microsoft.com/en-us/azure/sentinel/normalization-entity-user#userscopeid) in the [Schema Overview article](https://learn.microsoft.com/en-us/azure/sentinel/normalization-about-schemas). |
| **SrcUserSessionId** | Optional | String | The unique ID of the sign-in session of the Actor. Example: `102pTUgC3p8RIqHvzxLCHnFlg` |

### Inspection fields

| **Field** | **Class** | **Type** | **Notes** |
| --- | --- | --- | --- |
| **Rule** | Alias | string | Either the value of RuleName or the value of RuleNumber. If the value of RuleNumber is used, the type should be converted to string. |
| **RuleNumber** | Optional | int | The number of the rule associated with the alert.e.g. `123456` |
| **RuleName** | Optional | string | The name or ID of the rule associated with the alert.e.g. `Server PSEXEC Execution via Remote Access` |
| **ThreatId** | Optional | string | The ID of the threat or malware identified in the alert. e.g. `1234567891011121314` |
| **ThreatCategory** | Optional | String | The category of the threat or malware identified in the alert.Supported values are: `Malware`, `Ransomware`, `Trojan`, `Virus`, `Worm`, `Adware`, `Spyware`, `Rootkit`, `Cryptominor`, `Phishing`, `Spam`, `MaliciousUrl`, `Spoofing`, `Security Policy Violation`, `Unknown` |
| **ThreatName** | Optional | string | The name of the threat or malware identified in the alert. e.g. `Init.exe` |
| **ThreatConfidence** | Optional | ConfidenceLevel (Integer) | The confidence level of the threat identified, normalized to a value between 0 and a 100. |
| **ThreatOriginalConfidence** | Optional | string | The confidence level as reported by the originating system. |
| **ThreatRiskLevel** | Optional | RiskLevel (Integer) | The risk level associated with the threat. The level should be a number between 0 and 100.**Note**: The value might be provided in the source record by using a different scale, which should be normalized to this scale. The original value should be stored in ThreatRiskLevelOriginal. |
| **ThreatOriginalRiskLevel** | Optional | string | The risk level as reported by the originating system. |
| **ThreatIsActive** | Optional | bool | Indicates whether the threat is currently active.Supported values are: `True`, `False` |
| **ThreatFirstReportedTime** | Optional | Date/Time | Date and time when the threat was first reported. e.g. `2024-09-19T10:12:10.0000000Z` |
| **ThreatLastReportedTime** | Optional | Date/Time | Date and time when the threat was last reported. e.g. `2024-09-19T10:12:10.0000000Z` |

### Entity correlation fields

Note

Contributors don't need to populate these fields. Applicable parsers will populate them when internal Microsoft support is added.

| Field | Class | Type | Description |
| --- | --- | --- | --- |
| **SrcSystemEntityKey** | Optional | String | A stable, deterministic string identifier that uniquely identifies the source system within a single namespace. This system-wide unique identifier enables correlation with entities in other events and entity inventories. |
| **SrcUserAdditionalIds** | Optional | Dynamic | For the field structure and usage, see [Fields suffixed with AdditionalIds](https://learn.microsoft.com/en-us/azure/sentinel/normalization-common-fields#fields-suffixed-with-additionalids). |
| **SrcUserEntityKey** | Optional | String | A stable, deterministic string identifier that uniquely identifies the source user within a single namespace. This system-wide unique identifier enables correlation with entities in other events and entity inventories. |

## Schema updates

| Version | Changes |
| --- | --- |
| 0.1.1 | - Added inspection fields.- Added the source geolocation fields.- Added the source fields `SrcDescription`, `SrcOriginalRiskLevel`, `SrcOriginalUserType`, `SrcPortNumber`, `SrcRiskLevel`, `SrcUserScope`, `SrcUserScopeId`, `SrcUserSessionId`, and `SrcUserUid`.- Added the aliases `Src` and `User`.- The fields `SrcUserUid` and `ThreatField` are available in the `ASimDhcpEventLogs` table but aren't part of the schema. |
| 1.0.0 | Added entity correlation fields. |
