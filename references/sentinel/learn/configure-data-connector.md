# Connect Data Sources to Microsoft Sentinel by using Data Connectors

> Source: https://learn.microsoft.com/en-us/azure/sentinel/configure-data-connector  
> Microsoft doc last updated: unknown


To connect data sources to Microsoft Sentinel, you need to install and configure data connectors. This article generally explains how to install data connectors available in the Microsoft Sentinel **Content hub** to ingest and analyze data for improved threat detection.

- [Microsoft Sentinel data connectors](https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources)
- [Find your Microsoft Sentinel data connector](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference)
- [Discover and manage Microsoft Sentinel out-of-the-box content](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-deploy)

Important

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview).

## Prerequisites

Before you begin, make sure you have the appropriate access and you or someone in your organization installs the related solution.

- You must have read and write permissions on the Microsoft Sentinel workspace.
- Install the solution that includes the data connector from the **Content Hub** in Microsoft Sentinel. For more information, see [Discover and manage Microsoft Sentinel out-of-the-box content](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-deploy).

## Enable a data connector

After you or someone in your organization installs the solution that includes the data connector you need, configure the data connector to start ingesting data.

1. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), select **Setup & configuration** &gt; **Data management** &gt; **Data & connectors**, select the **Connectors** tab, and select **Classic connectors - Microsoft Sentinel** from the connector selector. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **Configuration**, select **Data connectors**.
2. Search for and select the connector. If you don't see the data connector you want, check again that the relevant solution is installed in the **Content hub**.
3. Select **Open connector page**.

# [Defender portal](#tab/defender-portal)


# [Azure portal](#tab/azure-portal)
## 

---
4. Review the **Prerequisites** for your data connector and ensure that they're fulfilled.
5. Follow the steps outlined in the **Configurations** section for your data connector.

    For some connectors, find more specific configuration information in the **Collect data** section of the relevant connector article in [Find your Microsoft Sentinel data connector](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference).

    - [Connect Microsoft Sentinel to Azure, Windows, Microsoft, and Amazon services](https://learn.microsoft.com/en-us/azure/sentinel/connect-azure-windows-microsoft-services)
    - [Data connector prerequisites](https://learn.microsoft.com/en-us/azure/sentinel/data-connectors-reference#windows-security-events-via-ama)

### Configure data retention and tiering

If you have onboarded to the Microsoft Sentinel data lake, you can configure data retention and tiering for the data connector. The data lake consists of an analytics tier - your current Microsoft Sentinel workspaces, and a data lake tier where you can store data for up to 12 years. For more information on onboarding, see [Onboarding to Microsoft Sentinel data lake](https://learn.microsoft.com/en-us/azure/sentinel/datalake/sentinel-lake-onboarding).

When you enable a connector, by default the data is sent to the analytics tier and mirrored in the data lake tier. Configure data retention in each tier or send the data only to the data lake tier. Retention and tiering are managed from the connector setup pages, or using the **Tables** tab under **Setup & configuration** &gt; **Data management** &gt; **Data & connectors** in the Defender portal. For more information on table management and retention, see [Manage data tiers and retention in Microsoft Defender Portal](https://learn.microsoft.com/en-us/azure/sentinel/manage-data-overview).

Once you have set up your connector, configure data retention and tiering using the following steps:

1. On the **Connector details** page, in the **Table management** section, select the table you want to manage.

    
2. The table details panel opens on the **Overview** tab, showing the current retention settings.
3. To configure retention, select the **Retention** tab. 
4. On the **Retention** tab, you can change the retention settings for the analytics tier and the data lake tier. The default is to mirror the data to the data lake tier with the same retention as the analytics tier.
5. Under **Analytics retention** select the retention period for the analytics tier.
6. To configure the data lake tier, select a retention period from the **Total retention** drop-down list. 
7. To change the tier to data lake only, select the **Data lake tier** and select a retention period from the **Retention** drop-down list. Selecting this option stops further ingestion to the analytics tier.
8. Select **Save** to save the changes.



After you configure the data connector, it might take some time for the data to be ingested into Microsoft Sentinel. It takes 90 to 120 minutes for data to be ingested into the data lake. When the data connector is connected, you see a summary of the data in the **Data received** graph, and the connectivity status of the data types.



## Enable User and Entity Behavior Analytics (UEBA) from supported connectors

[User and Entity Behavior Analytics (UEBA) in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/identify-threats-with-entity-behavior-analytics) analyzes logs and alerts from connected data sources to build baseline behavioral profiles of your organization's entities—such as users, hosts, IP addresses, and applications. Using machine learning, UEBA identifies anomalous activity that may indicate a compromised asset.

To enable UEBA from supported data connectors in Microsoft Defender portal:

1. From the Microsoft Defender portal navigation menu, select **Setup & configuration** &gt; **Data management** &gt; **Data & connectors**, select the **Connectors** tab, and select **Classic connectors - Microsoft Sentinel** from the connector selector.
2. Select a UEBA supported data connector that supports UEBA. For more information about UEBA supported data connectors and tables, see [Microsoft Sentinel UEBA reference](https://learn.microsoft.com/en-us/azure/sentinel/ueba-reference#ueba-data-sources).
3. From the data connector pane, select **Open connector page**.
4. On the **Connector details** page, select **Advanced options**.
5. Under **Configure UEBA**, toggle on the tables you want to enable for UEBA.

    

## Find your data

After you enable the connector successfully, the connector begins to stream data to the table schemas related to the data types you configured.

In the Defender portal, query data in the **Advanced hunting** page, or in the Azure portal, query data in the **Logs** page.

Navigate to **Data lake explorer** &gt; **KQL queries** to query data in the data lake. For more information, see [KQL and the Microsoft Sentinel data lake](https://learn.microsoft.com/en-us/azure/sentinel/datalake/kql-overview).

## Find support for a data connector

Both Microsoft and other organizations author Microsoft Sentinel data connectors. Find the support contact on the connector's details page in Microsoft Sentinel.

1. For Microsoft Sentinel in the Defender portal, select **Setup & configuration** &gt; **Data management** &gt; **Data & connectors**, select the **Connectors** tab, and select **Classic connectors - Microsoft Sentinel** from the connector selector. For Microsoft Sentinel in the Azure portal, under **Configuration**, select **Data connectors**.
2. Select the relevant connector.
3. To access support and maintenance for the connector, use the support contact link in the **Supported by** field on the side panel for the connector.

    

For more information, see [Data connector support](https://learn.microsoft.com/en-us/azure/sentinel/connect-data-sources#data-connector-support).
