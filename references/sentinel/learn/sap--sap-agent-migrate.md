# Migrate to the Microsoft Sentinel agentless SAP data connector

> Source: https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-agent-migrate  
> Microsoft doc last updated: unknown


Follow this guide to migrate from the containerized SAP agent to the agentless data connector for the Microsoft Sentinel solution for SAP applications.

The containerized data connector agent for SAP [retired on September 14, 2026](https://azure.microsoft.com/updates?id=571342), and is unsupported and unmaintained. Existing TLS-compliant agents might continue sending logs through the retired HTTP Data Collector API. On October 14, 2026, container images will be removed, preventing new pulls, installation, redeployment, scaling, replacement, and disaster recovery. Customers must migrate to the supported SAP agentless connector. Customers who use the agentless data connector aren't affected.

## Why move to the agentless data connector?

The agentless connector offers these advantages:

- Simplified deployment with zero footprint on SAP NetWeaver.
- Reduced maintenance overhead without container management and standard SAP updates.
- Future-proof architecture based on SAP Integration Suite and SAP Cloud Connector.
- Improved scalability.

The migration process involves deploying the agentless connector side by side with the existing containerized agent, validating log retrieval from the agentless connector, and then decommissioning the containerized agent.

Existing analytics rules, workbooks, and playbooks for the Microsoft Sentinel solution for SAP applications remain functional with the agentless data connector. Enhancements to the [KQL functions](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-solution-function-reference) support both data ingestion methods side by side. The functions use the fuzzy union operator to combine data from both sources when available.

## Migration path

Creation of new containerized agents is disabled. Use the agentless data connector when you onboard new SAP systems, and migrate existing containerized agents as soon as possible. Complete migration before container images are removed on October 14, 2026.

1. **Assess**: Review your existing containerized SAP agent deployment to identify monitored SAP systems, log types collected, and any custom configurations.
2. **Review**: Compare the configuration options and capabilities of the containerized agent and the agentless data connector.
3. **Deploy**: Set up the agentless data connector by following [Deploy the Microsoft Sentinel solution for SAP applications](https://learn.microsoft.com/en-us/azure/sentinel/sap/deploy-sap-security-content).
4. **Validate**: Confirm that all required SAP tables and log types are being collected correctly from your SAP systems by the agentless data connector. Use KQL queries to verify log ingestion. 

    ```kql
    let startTime = ago(1h);
    let endTime = now();
    ABAPAuditLog
    | where TimeGenerated between (startTime .. endTime)
    | summarize Count = count() by SourceSystem, bin(TimeGenerated, 5m)
    | order by TimeGenerated desc
    ```
5. **Monitor**: Run both the containerized agent and the agentless data connector in parallel for a defined period to ensure stable and complete log collection. Confirm that analytics rules, workbooks, hunting queries, and playbooks return the expected results with logs ingested by the agentless connector.
6. **Decommission**: After you validate the agentless data connector, decommission the containerized SAP agent by following [Stop SAP data collection](https://learn.microsoft.com/en-us/azure/sentinel/sap/stop-collection).

Tip

Follow the [agentless migration video playlist](https://www.youtube.com/playlist?list=PLmAptfqzxVEV69k9hwfI4zVOb_o6LgfDV) for latest insights for a smooth transition.

Important

Review the authorizations of the Sentinel user and role on your SAP systems used with the containerized agent. The agentless data connector requires less but different authorizations compared to the containerized SAP agent. Refer to the [configuration guide](https://learn.microsoft.com/en-us/en-us/azure/sentinel/sap/preparing-sap#configure-the-microsoft-sentinel-role) for details and SAP role sample for minimum authorizations.

Warning

The retirement doesn't change pricing or billing meters. However, the agentless data connector uses different identification methods than the containerized data connector. Review billing exclusions for selected SAP SIDs, and contact your account representative before you migrate.

## Feature parity

The agentless data connector provides built-in feature parity with the containerized SAP agent for most important use cases regarding analytic rules and workbooks. See the [content reference](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-solution-security-content) for details.

All [analytics rules and workbooks](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-solution-security-content#built-in-analytics-rules) built on the underlying SAP sources mentioned on the [table reference](https://learn.microsoft.com/en-us/azure/sentinel/sap/sap-solution-log-reference#logs-collected-by-the-agentless-data-connector) remain functional without any changes.

These sources include but are not limited to the following logs:

- Security Audit Log (ABAPAuditLog\_CL vs. ABAPAuditLog)
- Change Documents Log (ABAPChangeDocsLog\_CL vs. ABAPChangeDocsLog)
- User and User Authorization Details (multiple ABAPUser tables vs. ABAPUserDetails and ABAPAuthorizationDetails)

The solution scope can be extended through [extensions patterns](https://github.com/Azure-Samples/Sentinel-For-SAP-Community) available for the agentless data connector. Watchlists and Playbooks remain fully functional without any changes.

The "SAPCon" prefix was from analytic rules dropped for clarity.

SAP HANA database or OS-level detections are out of scope for the comparison because they are covered by their own connectors in Microsoft Sentinel.

Note

The cross-workspace deployment option (installing SAP data and SOC data on separate workspaces) is no longer needed with the unified workspace in the Microsoft Defender portal and has been removed from the portal experience. If you still need a split deployment, the underlying ARM APIs continue to support it - the option is only removed from the UI.
