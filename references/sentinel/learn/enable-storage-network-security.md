# Enable Network Security for Azure Storage Blob Connectors

> Source: https://learn.microsoft.com/en-us/azure/sentinel/enable-storage-network-security  
> Microsoft doc last updated: unknown


## Overview

This article provides step-by-step instructions on how to enable network security on the storage resources integrated with your Azure Storage connector. Azure network security perimeter (NSP) is an Azure-native feature that creates a logical isolation boundary for your PaaS resources. By associating resources like storage accounts or databases with an NSP, you can centrally manage network access using a simplified rule set. For more information, see [Network security perimeter concepts](https://learn.microsoft.com/en-us/en-us/azure/private-link/network-security-perimeter-concepts).

## Prerequisites

Before you begin, you must have the following Azure Storage connector resources already deployed and configured:

- **Azure Storage account**: The storage account integrated with your Azure Storage connector.
- **Azure Storage queue**: The queue that receives blob creation event notifications.
- **Event Grid system topic**: The system topic on the storage account that streams blob creation events to the storage queue.

If you haven't created these resources yet, see [Set up your Azure Storage Connector to stream logs to Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/setup-azure-storage-connector).

To complete this setup, ensure you have the following permissions:

- Subscription Owner or Contributor to create network security perimeter resources.
- Storage Account Contributor to associate the storage account with the NSP.
- Storage Account User Access Administrator or Owner to assign RBAC roles to the Event Grid managed identity.
- Event Grid Contributor to enable managed identity and manage event subscriptions.

## Enable Network Security

To enable network security on the storage resources integrated with your Azure Storage connector, create a Network Security Perimeter (NSP), associate the storage account with it, and configure the rules to allow traffic from Event Grid and other required sources while blocking unauthorized access. Use the following steps to complete the Network Security Perimeter configuration for the storage account.

### Create a Network Security Perimeter

To create a Network Security Perimeter in the Azure portal, perform the following steps:

1. In the Azure portal, search for *Network Security Perimeters*
2. Select **Create**.
3. Select a **Subscription** and **Resource group**.
4. Enter **Name**, for example `storageblob-connectors-nsp`
5. Select a **Region**. The region must be the same region as the storage account.
6. Enter a **Profile name** or accept the default. The profile defines the set of rules that are applied to associated resources. You can have multiple profiles within a single NSP to apply different rules to different resources if required.
7. Select **Review + create**, then select **Create**.

    

### Associate the Storage Account with the Network Security Perimeter

To associate the storage account with the Network Security Perimeter, perform the following steps:

1. Open your newly created Network Security Perimeter resource in the Azure portal.
2. Select **Profiles**, then select the profile name you used when creating the NSP resource.
3. Select **Associated resources**.
4. Select **Add**.
5. Search for and add your storage account, then select **Select**.
6. Select **Associate**.

The access mode is set to **Transition** by default, allowing you to validate the configuration before enforcing restrictions.



### Enable System-Assigned Identity on Event Grid System Topic

To enable a system-assigned managed identity on the Event Grid system topic, perform the following steps:

1. From your storage account, navigate to the **Events** tab.
2. Select the **System Topic** used to stream blob creation events to the storage queue.

    
3. Select **Identity**.
4. On the **System assigned** tab, set the **Status** to **On**.
5. Select **Save**, then copy the managed identity's **Object ID**. You need this Object ID when assigning the **Storage Queue Data Message Sender** role in the next section.

    

### Grant RBAC permissions on the Storage Queue

To grant the Event Grid system topic managed identity permission to send messages to the storage queue, perform the following steps:

1. Navigate to your **Storage Account**.
2. Select **Access Control (IAM)**.
3. Select **Add**.
4. Search for and select the **Storage Queue Data Message Sender** role (scope: the storage account).
5. Select the **Members** tab and then **Select members**.
6. In the **Select members** pane, paste the Object ID of the system-assigned managed identity for the Event Grid system topic.
7. Select the managed identity and then select **Select**.
8. Select **Review + assign** to complete the role assignment. 

### Enable Managed Identity on the event subscription

To enable managed identity on the event subscription, perform the following steps:

1. Open the **Event Grid System Topic**.
2. Select the event subscription that targets the queue.
3. Select the **Additional settings** tab.
4. Set **Managed identity type** to **System-assigned**.
5. Select **Save**.
6. Review the Event Grid subscription metrics to validate messages are successfully published to the storage queue after this update.



### Configure Inbound Access rules on the Network Security Perimeter profile

The following rules are required to allow Event Grid to deliver messages to the storage account while blocking unauthorized access. Depending on the system sending data to the storage account or accessing the storage resources, you may need to add additional inbound rules. Review your scenario and traffic patterns to determine whether you need only the required Event Grid rules or additional inbound NSP rules, and allow time for rule propagation.

#### Rule 1: Allow the Subscription (Event Grid Delivery)

Event Grid delivery doesn't originate from fixed public IPs. The NSP validates delivery using subscription identity.

1. Navigate to Network Security Perimeter and select your NSP.
2. Select **Profiles** and then select the profile associated with your storage account.
3. Select **Inbound access rules** and then select **Add**.

    
4. Enter a **Rule name**; for example, `Allow-Subscription`.
5. Select *Subscription* from the **Source type** drop-down.
6. Select your subscription from the **Allowed Sources** drop-down.
7. Select **Add** to create the rule.

    

Note

Rules can take a few minutes to appear in the list after creation.

#### Rule 2: Allow Scuba service IP ranges

Create an inbound rule that allows the Scuba service IP ranges required for this scenario.

1. Create a second **Inbound access rules**.
2. Enter a **Rule name**; for example, `Allow-Scuba`.
3. Select **IP address ranges** from the **Source type** drop-down.
4. Open the [Download Azure service tags JSON files](https://learn.microsoft.com/en-us/en-us/azure/virtual-network/service-tags-overview#discover-service-tags-by-using-downloadable-json-files) page.
5. Select your cloud; for example, **Azure Public**.
6. Select the **Download** button and open the downloaded file to get the list of IP ranges.
7. Find the `Scuba` service tag and copy the associated IPv4 ranges.

    Important

    Remove the quotes from the IP ranges and ensure that there's no trailing comma on the last entry before pasting them into the **Allowed Sources** field. Service tag ranges update over time; refresh regularly to keep rules current.
8. Paste the IPv4 ranges into the **Allowed Sources** field after removing any quotes and trailing commas.
9. Select **Add** to create the rule.

    

### Validate and enforce

After configuring the rules, monitor the diagnostic logs for the Network Security Perimeter to validate that legitimate traffic is allowed and there are no disruptions. Once you have confirmed that the rules are correctly allowing necessary traffic, you can switch from Transition mode to Enforced mode to block unauthorized access.

#### Transition mode

Enable Network Security Perimeter diagnostic logs and review collected telemetry to validate communication patterns before enforcement. For more information, see [Diagnostic logs for Network Security Perimeter](https://learn.microsoft.com/en-us/en-us/azure/private-link/network-security-perimeter-diagnostic-logs).

#### Apply Enforcement mode

Once validation is successful, set the access mode to **Enforced** as follows:

1. From the Network Security Perimeter page, under **Settings**, select **Associated resources**.
2. Select the storage account.
3. Select **Change access mode**.
4. Select **Enforced** and then **Save**.

    

### Post-enforcement validation

After you set the NSP access mode to **Enforced**, monitor the environment closely for any blocked traffic that may indicate misconfigurations. Validate the Event Grid configuration isn't impacted by reviewing the Event Grid system topic subscription metrics.

Use the diagnostic logs to investigate and resolve any issues that arise. Review the metrics on the storage account (queue ingress and errors) and Event Grid (delivery success) to validate for any errors. Roll back to Transition Mode if you experience any disruption and repeat investigation using the diagnostic logs.

#### Set Secured by Perimeter on the Storage Account (Optional)

Setting the storage account to **Secured by Perimeter** ensures that all traffic to the storage account is evaluated against the Network Security Perimeter rules and blocks public network access.

1. Navigate to your **Storage Account**.
2. Under **Security + networking**, select **Networking**.
3. Under **Public network access**, select **Manage**.
4. Set **Secured by Perimeter (Most restricted)**.
5. Select **Save**.


