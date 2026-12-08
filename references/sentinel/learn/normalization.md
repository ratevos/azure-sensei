# Normalization and the Advanced Security Information Model (ASIM)

> Source: https://learn.microsoft.com/en-us/azure/sentinel/normalization  
> Microsoft doc last updated: unknown


Microsoft Sentinel ingests data from many sources. Working with various data types and tables together requires you to understand each of them, and write and use unique sets of data for analytics rules, workbooks, and hunting queries for each type or schema.

Sometimes, you'll need separate rules, workbooks, and queries, even when data types share common elements, such as firewall devices. Correlating between different types of data during an investigation and hunting can also be challenging.

The Advanced Security Information Model (ASIM) is a layer that is located between these diverse sources and the user. ASIM follows the [robustness principle](https://en.wikipedia.org/wiki/Robustness_principle): **"Be strict in what you send, be flexible in what you accept"**. Using the robustness principle as design pattern, ASIM transforms the proprietary source telemetry collected by Microsoft Sentinel to user friendly data to facilitate exchange and integration.

This article provides an overview of the Advanced Security Information Model (ASIM), its use cases, and major components.

Tip

Also watch the [ASIM Webinar](https://www.youtube.com/watch?v=WoGD-JeC7ng) or review the [webinar slides](https://1drv.ms/b/s!AnEPjr8tHcNmjDY1cro08Fk3KUj-?e=murYHG).

## Common ASIM usage

ASIM provides a seamless experience for handling various sources in uniform, normalized views, by providing the following functionality:

- **Cross source detection**. Normalized analytics rules work across sources, on-premises and cloud, and detect attacks such as brute force or impossible travel across systems, including Okta, AWS, and Azure.
- **Source agnostic content**. The coverage of both built-in and custom content using ASIM automatically expands to any source that supports ASIM, even if the source was added after the content was created. For example, process event analytics support any source that a customer may use to bring in the data, such as Microsoft Defender for Endpoint, Windows Events, and Sysmon.
- **Support for your custom sources**, in built-in analytics
- **Ease of use**. After an analyst learns ASIM, writing queries is much simpler as the field names are always the same.

### ASIM and the Open Source Security Events Metadata

ASIM aligns with the [Open Source Security Events Metadata (OSSEM)](https://ossemproject.com/intro.html) common information model, allowing for predictable entities correlation across normalized tables.

OSSEM is a community-led project that focuses primarily on the documentation and standardization of security event logs from diverse data sources and operating systems. The project also provides a Common Information Model (CIM) that can be used for data engineers during data normalization procedures to allow security analysts to query and analyze data across diverse data sources.

For more information, see the [OSSEM reference documentation](https://ossemproject.com/cdm/guidelines/entity_structure.html).

## ASIM components

The following image shows how non-normalized data can be translated into normalized content and used in Microsoft Sentinel. For example, you can start with a custom, product-specific, non-normalized table, and use a parser and a normalization schema to convert that table to normalized data. Use your normalized data in both Microsoft and custom analytics, rules, workbooks, queries, and more.



ASIM includes the following components:

### Normalized schemas

Normalized schemas cover standard sets of predictable event types that you can use when building unified capabilities. Each schema defines the fields that represent an event, a normalized column naming convention, and a standard format for the field values.

ASIM currently defines the following schemas:

- [Agent Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-agent)
- [Alert Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-alert)
- [Audit Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-audit)
- [Authentication Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-authentication)
- [DHCP Activity](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-dhcp)
- [DNS Activity](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-dns)
- [Email Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-email)
- [File Activity](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-file-event)
- [Network Session](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-network)
- [Process Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-process-event)
- [Registry Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-registry-event)
- [User Management](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-user-management)
- [Web Session](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-web)

ASIM also defines the [Asset Entity](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-asset) schema for normalizing asset inventories and change feeds.

For more information, see [ASIM schemas](https://learn.microsoft.com/en-us/azure/sentinel/normalization-about-schemas).

### Query time parsers

ASIM uses query time parsers to map existing data to the normalized schemas using [KQL functions](https://learn.microsoft.com/en-us/en-us/kusto/query/functions/user-defined-functions?view=microsoft-sentinel&amp;preserve-view=true). Many ASIM parsers are available out of the box with Microsoft Sentinel. More parsers, and versions of the built-in parsers that can be modified can be deployed from the [Microsoft Sentinel GitHub repository](https://aka.ms/AzSentinelASim).

For more information, see [ASIM parsers](https://learn.microsoft.com/en-us/azure/sentinel/normalization-parsers-overview).

### Ingest time normalization

Query time parsers have many advantages:

- They do not require the data to be modified, thus preserving the source format.
- Since they do not modify the data, but rather presents a view of the data, they are easy to develop. Developing, testing and fixing a parser can all be done on existing data. Moreover, parsers can be fixed when an issue is discovered and the fix will apply to existing data.

On the other hand, while ASIM parsers are optimized, query time parsing can slow down queries, especially on large data sets. To resolve this, Microsoft Sentinel complements query time parsing with ingest time parsing. Using ingest transformation the events are normalized to normalized table, accelerating queries that use normalized data.

Currently, ASIM supports the following native normalized tables as a destination for ingest time normalization:

- [**ASimAuditEventLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimauditeventlogs) for the [Audit Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-audit) schema.
- [**ASimAuthenticationEventLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimauthenticationeventlogs) for the [Authentication](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-authentication) schema.
- [**ASimDhcpEventLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimdhcpeventlogs) for the [DHCP Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-dhcp) schema.
- [**ASimDnsActivityLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimdnsactivitylogs) for the [DNS](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-dns) schema.
- [**ASimFileEventLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimfileeventlogs) for the [File Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-file-event) schema.
- [**ASimNetworkSessionLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimnetworksessionlogs) for the [Network Session](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-network) schema.
- [**ASimProcessEventLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimprocesseventlogs) for the [Process Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-process-event) schema.
- [**ASimRegistryEventLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimregistryeventlogs) for the [Registry Event](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-registry-event) schema.
- [**ASimUserManagementActivityLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimusermanagementactivitylogs) for the [User Management](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-user-management) schema.
- [**ASimWebSessionLogs**](https://learn.microsoft.com/en-us/en-us/azure/azure-monitor/reference/tables/asimwebsessionlogs) for the [Web Session](https://learn.microsoft.com/en-us/azure/sentinel/normalization-schema-web) schema.

For more information, see [Ingest Time Normalization](https://learn.microsoft.com/en-us/azure/sentinel/normalization-ingest-time).

### Content for each normalized schema

Content which uses ASIM includes solutions, analytics rules, workbooks, hunting queries, and more. Content for each normalized schema works on any normalized data without the need to create source-specific content.

For more information, see [ASIM content](https://learn.microsoft.com/en-us/azure/sentinel/normalization-content).

## Getting started with ASIM

To start using ASIM:

- Deploy an ASIM based domain solution such as the [Network Threat Protection Essentials](https://azuremarketplace.microsoft.com/marketplace/apps/azuresentinel.azure-sentinel-solution-networkthreatdetection?tab=Overview) domain solution.
- Activate analytics rule templates that use ASIM. For more information, see the [ASIM content list](https://learn.microsoft.com/en-us/azure/sentinel/normalization-content#builtin).
- Use the ASIM hunting queries from the Microsoft Sentinel GitHub repository, when querying logs in KQL in the Microsoft Sentinel **Logs** page. For more information, see the [ASIM content list](https://learn.microsoft.com/en-us/azure/sentinel/normalization-content#builtin).
- Write your own analytics rules using ASIM or [convert existing ones](https://learn.microsoft.com/en-us/azure/sentinel/normalization-content#builtin).
- Enable your custom data to use built-in analytics by [writing parsers](https://learn.microsoft.com/en-us/azure/sentinel/normalization-develop-parsers) for your custom sources and [adding](https://learn.microsoft.com/en-us/azure/sentinel/normalization-manage-parsers) them to the relevant source agnostic parser.
