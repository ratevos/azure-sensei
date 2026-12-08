# Create custom hunting queries in Microsoft Sentinel - Microsoft Sentinel

> Source: https://learn.microsoft.com/en-us/azure/sentinel/hunts-custom-queries  
> Microsoft doc last updated: unknown


## Overview

Hunt for security threats across your organization's data sources with custom hunting queries. Microsoft Sentinel provides built-in hunting queries to help you find issues in the data you have on your network. In addition to built-in hunting queries, you can create custom hunting queries. For more information about hunting queries, see [Threat hunting in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/hunting).

## Create a new query

To create a custom hunting query, first open **Hunting** in Microsoft Sentinel, and then select the **Queries** tab.

1. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **Threat management** select **Hunting**. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), use either navigation path:

    - In Microsoft Sentinel: **Microsoft Sentinel &gt; Threat management &gt; Hunting**.
    - In ISOC main navigation menu: **Investigation & response &gt; Hunts**.
2. Select the **Queries** tab.
3. From the command bar, select **New query**.

# [Defender portal](#tab/defender-portal)


# [Azure portal](#tab/azure-portal)
## 

---
4. Fill in all the blank fields.

    1. Create entity mappings by selecting entity types, identifiers, and columns.

        
    2. Map MITRE ATT&CK techniques to your hunting queries by selecting the tactic, technique, and sub-technique (if applicable).

        
5. When your finished defining your query, select **Create**.

## Clone an existing query

Clone a custom or built-in query and edit it as needed.

1. From the **Hunting** &gt; **Queries** tab, select the hunting query you want to clone.
2. Select the ellipsis (...) in the line of the query you want to modify, and select **Clone**.

# [Defender portal](#tab/defender-portal)


# [Azure portal](#tab/azure-portal)
## 

---
3. Edit the query and other fields as appropriate.
4. Select **Create**.

## Edit an existing custom query

Only queries that come from a custom content source can be edited. Queries from other content sources, such as content hub solutions or repositories, must be edited in the content source where the query was originally created.

1. From the **Hunting** &gt; **Queries** tab, select the hunting query you want to change.
2. Select the ellipsis (...) in the line of the query you want to change, and select **Edit**.
3. Update the **Query** field with the updated query. You can also change the entity mapping and techniques.
4. When finished select **Save**.
