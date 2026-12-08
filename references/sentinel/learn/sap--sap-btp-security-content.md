# Microsoft Sentinel Solution for SAP BTP - security content reference

> Source: https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-btp-security-content  
> Microsoft doc last updated: unknown


Use this reference to review the security content available for the Microsoft Sentinel Solution for SAP BTP.

Available security content includes a built-in workbook and analytics rules. You can also add SAP-related [watchlists](https://learn.microsoft.com/en-us/azure/sentinel/watchlists) to use in your search, detection rules, threat hunting, and response playbooks.

[Learn more about the solution](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-btp-solution-overview).

## SAP BTP workbook

The BTP Activity Workbook provides a dashboard overview of BTP activity.



The **Overview** tab shows:

- An overview of BTP subaccounts, helping analysts identify the most active accounts and the type of ingested data.
- Subaccount sign-in activity, helping analysts identify spikes and trends that might be associated with sign-in failures in SAP Business Application Studio (BAS).
- Timeline of BTP activity and number of BTP security alerts, helping analysts search for any correlation between the two.

The **Identity Management** tab shows a grid of identity management events, such as user and security role changes, in a human-readable format. The search bar lets you quickly find specific changes.



The workbook also includes an optional **Application Vulnerabilities** tab for SAP Application Vulnerability Report Service findings. The **Overview** tab includes a vulnerability posture KPI to help you monitor these findings alongside BTP activity.

For more information, see [Tutorial: Visualize and monitor your data](https://learn.microsoft.com/en-us/azure/sentinel/monitor-your-data) and [Deploy Microsoft Sentinel Solution for SAP BTP](https://learn.microsoft.com/en-us/azure/sentinel/sap/deploy-sap-btp-solution).

## Built-in analytics rules

These analytics rules detect suspicious activity using SAP BTP audit logs. The rules are organized by SAP service or product area. For more information see SAP's official documentation about [Security Events Logged by Cloud Foundry Services](https://help.sap.com/docs/btp/sap-business-technology-platform/security-events-logged-by-cf-services?version=Cloud) on SAP BTP.

**Data sources**: SAPBTPAuditLog\_CL

### SAP Cloud Integration - Integration Suite

| Rule name | Description | Source action | Tactics |
| --- | --- | --- | --- |
| **BTP - Cloud Integration access policy tampering** | Detects unauthorized modification of access policies that could allow attackers to gain access to sensitive integration artifacts or evade security controls. | Create, change, or delete access policies or artifact references in SAP Cloud Integration. | Defense Evasion, Privilege Escalation |
| **BTP - Cloud Integration artifact deployment** | Detects deployment of potentially malicious integration flows that could be used for data exfiltration, persistence, or executing unauthorized code in the integration environment. | Deploy or undeploy integration artifacts in SAP Cloud Integration. | Execution, Persistence |
| **BTP - Cloud Integration JDBC data source changes** | Detects manipulation of database connections that could enable unauthorized access to backend systems or credential theft from stored connection strings. | Deploy or undeploy JDBC data sources in SAP Cloud Integration. | Credential Access, Lateral Movement |
| **BTP - Cloud Integration package import or transport** | Detects potentially malicious package imports that could introduce backdoors, supply chain compromises, or unauthorized code into the integration environment. | Import or transport integration packages/artifacts in SAP Cloud Integration. | Initial Access, Persistence |
| **BTP - Cloud Integration tampering with security material** | Detects unauthorized access to credentials, certificates, and encryption keys that could enable attackers to compromise external systems or intercept encrypted communications. | Create, update, or delete credentials, X.509 certificates, or PGP keys in SAP Cloud Integration. | Credential Access, Defense Evasion |

### SAP Cloud Identity Service - Identity Authentication

| Rule name | Description | Source action | Tactics |
| --- | --- | --- | --- |
| **BTP - Cloud Identity Service application configuration monitor** | Detects creation or modification of federated applications (SAML/OIDC) that could allow attackers to establish persistent backdoor access through rogue SSO configurations. | Create, update, or delete SSO domain/service provider configurations in SAP Cloud Identity Service. | Credential Access, Privilege Escalation |
| **BTP - Mass user deletion in Cloud Identity Service** | Detects large-scale user account deletion that could indicate a destructive attack, attempted cover-up of unauthorized activity, or denial of service against legitimate users.Default threshold: 10 | Delete count of user accounts over the defined threshold in SAP Cloud Identity Service. | Impact |
| **BTP - User added to privileged Administrators list** | Detects privilege escalation through assignment of powerful identity management permissions that could enable attackers to create backdoor accounts or modify authentication controls. | Grant privileged administrator permissions to a user in SAP Cloud Identity Service. | Lateral Movement, Privilege Escalation |

### SAP Business Application Studio (BAS)

| Rule name | Description | Source action | Tactics |
| --- | --- | --- | --- |
| **BTP - Failed access attempts across multiple BAS subaccounts** | Detects reconnaissance activity or credential spray attacks targeting development environments in multiple subaccounts, indicating potential preparation for a broader compromise.Default threshold: 3 | Run failed sign-in attempts to BAS over the defined threshold number of subaccounts. | Discovery, Reconnaissance |
| **BTP - Malware detected in BAS dev space** | Detects malicious code in development workspaces that could be used to compromise the software supply chain, inject backdoors into applications, or establish persistence in the development environment. | Copy or create a malware file in a BAS developer space. | Execution, Persistence, Resource Development |

### SAP Build Work Zone

| Rule name | Description | Source action | Tactics |
| --- | --- | --- | --- |
| **BTP - Build Work Zone unauthorized access and role tampering** | Detects attempts to access restricted portal resources or mass deletion of access controls that could indicate an attacker removing security boundaries or covering tracks after unauthorized activity. | Detect unauthorized OData service access or mass deletion of roles/users in SAP Build Work Zone. | Initial Access, Persistence, Defense Evasion |

### SAP BTP platform and subaccounts

| Rule name | Description | Source action | Tactics |
| --- | --- | --- | --- |
| **BTP - Audit log service unavailable** | Detects potential tampering with audit logging that could indicate an attacker attempting to operate without detection by disabling security monitoring or hiding malicious activity. | Subaccount fails to report audit logs exceeding configured threshold (default: 60 minutes). | Defense Evasion |
| **BTP - Mass user deletion in a subaccount** | Detects large-scale user deletion that could indicate a destructive attack, sabotage attempt, or effort to disrupt business operations by removing user access.Default threshold: 10 | Delete count of user accounts over the defined threshold. | Impact |
| **BTP - Trust and authorization Identity Provider monitor** | Detects modifications to federation and authentication settings that could enable attackers to establish alternate authentication paths, bypass security controls, or gain unauthorized access through identity provider manipulation. | Change, read, update, or delete any of the identity provider settings within a subaccount. | Credential Access, Privilege Escalation |
| **BTP - User added to sensitive privileged role collection** | Detects privilege escalation attempts through assignment of powerful administrative roles that could enable full control over subaccounts, connectivity, and security configurations. | Assign one of the following role collections to a user: - `Subaccount Service Administrator`- `Subaccount Administrator`- `Connectivity and Destination Administrator`- `Destination Administrator`- `Cloud Connector Administrator` | Lateral Movement, Privilege Escalation |

### SAP Application Vulnerability Report Service (Preview)

This rule correlates SAP Application Vulnerability Report Service findings with SAP BTP audit events to identify use of custom apps with open high or critical vulnerabilities. It requires data from both the **SAP BTP AVL** connector and the **SAP BTP audit events** connector.

**Data sources**: `SAPBTPAVL_CL`, `SAPBTPAuditLog_CL`

| Rule name | Description | Source action | Tactics |
| --- | --- | --- | --- |
| **SAP BTP - Use of custom app with high or critical vulnerability** | Detects use of a custom app that has an open high or critical vulnerability finding. The default minimum CVSS score is 7.0. Findings are evaluated over 14 days to account for the weekly vulnerability scan cadence, and only findings from the app's latest scan are considered. Findings without observed app use don't generate alerts. | Detect interactive XSUAA logins through an OAuth client that matches a vulnerable app in the same subaccount, or named-user application audit events in the same subaccount, Cloud Foundry organization, and space as the app. The activity must occur in the past hour. | Initial Access |

The rule has **Medium** severity and groups incidents by app and subaccount. Review the users, observed app activity, and vulnerability remediation recommendations when investigating an alert.
