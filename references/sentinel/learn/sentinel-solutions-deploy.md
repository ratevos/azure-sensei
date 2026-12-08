# Discover and deploy Microsoft Sentinel out-of-the-box content from Content hub

> Source: https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-deploy  
> Microsoft doc last updated: unknown


The Microsoft Sentinel Content hub is your centralized location to discover and manage out-of-the-box (built-in) content. In the Content hub, you find packaged solutions for end-to-end products by domain or industry. You have access to the vast number of standalone contributions hosted in our GitHub repository and feature blades.

- Discover solutions and standalone content with a consistent set of filtering capabilities based on status, content type, support, provider, and category.
- Install content in your workspace all at once or individually.
- View content in list view and quickly see which solutions have updates. Update solutions all at once while standalone content updates automatically.
- Manage a solution to install its content types and get the latest changes.
- Configure standalone content to create new active items based on the most up-to-date template.

If you're a partner who wants to create your own solution, see the [Microsoft Sentinel Solutions Build Guide](https://aka.ms/sentinelsolutionsbuildguide) for solution authoring and publishing.

Important

After **March 31, 2027**, Microsoft Sentinel will no longer be supported in the Azure portal and will be available only in the Microsoft Defender portal. All customers using Microsoft Sentinel in the Azure portal will be [redirected to the Defender portal and will use Microsoft Sentinel in the Defender portal only](https://learn.microsoft.com/en-us/azure/sentinel/overview#microsoft-sentinel-in-the-azure-portal-retirement-timeline).

If you're still using Microsoft Sentinel in the Azure portal, we recommend that you start planning your [transition to the Defender portal](https://learn.microsoft.com/en-us/azure/sentinel/move-to-defender) to ensure a smooth transition and take full advantage of the [unified security operations experience offered by Microsoft Defender](https://learn.microsoft.com/en-us/en-us/defender-xdr/isoc-overview).

## Prerequisites

To install, update, or delete standalone content or solutions in content hub, you need the **Microsoft Sentinel Contributor** role at the resource group level.

For more information about other roles and permissions supported for Microsoft Sentinel, see [Permissions in Microsoft Sentinel](https://learn.microsoft.com/en-us/azure/sentinel/roles).

## Discover content

The content hub offers the best way to find new content or manage the solutions you already installed.

1. For Microsoft Sentinel in the [Defender portal](https://security.microsoft.com/), select **Microsoft Sentinel** &gt; **Content management** &gt; **Content hub**. For Microsoft Sentinel in the [Azure portal](https://portal.azure.com), under **Content management**, select **Content hub**.

    The **Content hub** page displays a searchable grid or a list of solutions and standalone content.
2. Search for the solutions or standalone content items that you need. Either select specific values from the filters, or enter a search term into the **Search** box. Searches use AI to support fuzzy searches and approximate vocabulary.

    Press **ENTER** to start the search. Results are limited to 50 items, including solutions and content items within solutions. If you don't find what you need, refine your search or try different filters.

    For more information, see [Categories for Microsoft Sentinel out-of-the-box content and solutions](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions#categories-for-microsoft-sentinel-out-of-the-box-content-and-solutions).
3. In the list view ( ), select a solution from the list to view information about the solution as well as the types of content items it includes.

    Expand a solution in the search or filter results to view the list of content items it includes. The information pane on the side presents detailed information about the content item.

# [Defender portal](#tab/defender-portal)


# [Azure portal](#tab/azure-portal)


---

    Alternately, select the card view ( ) to view solutions presented in a grid. Each card shows the solution name, description, and categories. Select a card to view more information about the solution on the side.

To use a content item that's part of a solution, you must install the entire solution. If you've selected a specific content item in the list view, select **Install solution** in the details pane on the side to install the relevant solution.

For more information, see [Categories for Microsoft Sentinel out-of-the-box content and solutions](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions#categories-for-microsoft-sentinel-out-of-the-box-content-and-solutions).

## Install or update content

Install standalone content and solutions individually or all together in bulk. For more information on bulk operations, see Bulk install and update content.

If a solution that you deployed has updates since you last deployed it, the list view shows **Update** in the status column. The solution is also included in the **Updates** count at the top of the page.

Here's an example showing the install of an individual solution.

1. In the **Content hub**, search for and select the solution.
2. On the solutions details pane, from the bottom right-hand side, select **View details**.
3. Select **Create** or **Update**.
4. On the **Basics** tab, enter the subscription, resource group, and workspace to deploy the solution. For example:

    
5. Select **Next** to go through the remaining tabs to learn about, and in some cases configure, each of the content components.

    The tabs correspond with the content offered by the solution. Different solutions might have different types of content, so you might not see the same tabs in every solution.

    You might also be prompted to enter credentials to a non-Microsoft service so that Microsoft Sentinel can authenticate to your systems. For example, with playbooks, you might want to take response actions as prescribed in your system.
6. In the **Review + create** tab, wait for the `Validation Passed` message.
7. Select **Create** or **Update** to deploy the solution. You can also select the **Download a template for automation** link to deploy the solution as code.

### Install with dependencies

Some solutions have dependencies to install, including many [domain solutions](https://learn.microsoft.com/en-us/azure/sentinel/sentinel-solutions-catalog#domain-solutions) and solutions that use the unified Azure Monitor Agent (AMA) connectors for [CEF, Syslog](https://learn.microsoft.com/en-us/azure/sentinel/cef-syslog-ama-overview), or [custom logs](https://learn.microsoft.com/en-us/azure/sentinel/connect-custom-logs-ama).

If the solution has dependencies, select **Install with dependencies** to ensure that the required data connectors are also installed. In the dependency selection pane, select one or more of the dependencies to install them along with the original solution. The original solution you chose to install is always selected by default.

If one or more of the dependency solutions is already installed, but has updates, use the **Install/Update** button to both install and update all selected solutions in bulk. For example:



After you install a solution, each content type within the solution might require more steps to configure. For more information, see Enable content items in a solution.

## Bulk install and update content

Content hub supports a list view in addition to the default card view. Select the list view to install multiple solutions and standalone content all at once. Standalone content is kept up-to-date automatically. Any active or custom content created based on solutions or standalone content installed from content hub remains untouched.

1. To install or update items in bulk, change to the list view.
2. Search for or filter to find the content that you want to install or update in bulk.
3. Select the checkbox for each solution or standalone content that you want to install or update.
4. Select the **Install/Update** button. 

    If a solution or standalone content you selected was already installed or updated, no action is taken on that item. It doesn't interfere with the update and install of the other items.
5. Select **Manage** for each solution you installed. Content types within the solution might require more information for you to configure. For more information, see Enable content items in a solution.

## Install packages and templates using the API

If you're using the API to install solution packages or individual templates, follow these steps:

1. Retrieve the solution package or template:

    - To retrieve a package, use the [Get Product Package API](https://learn.microsoft.com/en-us/en-us/rest/api/securityinsights/product-package/get).
    - To retrieve an individual template, use the [Get Product Template API](https://learn.microsoft.com/en-us/en-us/rest/api/securityinsights/product-template/get).
2. In the API response, locate the `properties.mainTemplate` field. This field contains the Azure Resource Manager (ARM) template JSON that defines the solution or template resources.
3. Deploy the extracted `mainTemplate` using an [ARM template deployment](https://learn.microsoft.com/en-us/en-us/azure/azure-resource-manager/templates/overview#template-deployment-process), either through the Rest API, Azure CLI, or PowerShell.

## Enable content items in a solution

Centrally manage content items for installed solutions from the content hub.

1. In the content hub, select an installed solution where the version is 2.0.0 or higher.
2. On the solutions details page, select **Manage**.

    
3. Review the list of content items.

    
4. Select a content item to get started.

### Manage each content type

The following sections describe how to work with data connectors, analytics rules, hunting queries, workbooks, parsers, and playbooks as you manage a solution.

#### Connect a data connector

To connect a data connector, complete the configuration steps.

1. Select **Open connector page**.
2. Complete the data connector configuration steps.

    

    After you configure the data connector and logs are detected, the status changes to **Connected**.

#### Enable an analytics rule

Create a rule from a template or edit an existing rule.

1. View the template in the analytics template gallery.
2. If the template isn't used yet, select **Open** &gt; **Create rule** and follow the steps to enable the analytics rule.

    After you create a rule, the number of active rules created from the template is shown in the **Created content** column.
3. Select the active rules link to edit the existing rule. For example, the active rule link in the following image is under **Content created** and shows **2 items**.

    

#### Run or customize a hunting query

Run the provided hunting query or customize it.

1. To start searching right away, select **Run query** from the details page for quick results.

    
2. To customize your hunting query, select the link in the **Content name** column.

    In the hunting gallery, select the ellipses menu to clone the read-only query template. Cloned queries appear in the content hub **Created content** column.

#### Create a workbook from a template

To customize a workbook, save a copy from the template.

1. Select **View template** to open the workbook and see the visualizations.
2. Select **Save** to create an instance of the workbook template.
3. View your saved customizable workbook by selecting **View saved workbook**.
4. From the content hub, select the **1 item** link in the **Created content** column to manage the workbook.

    

#### Use a parser

When a solution is installed, any parsers included are added as workspace functions in Log Analytics.

1. Select **Load the function code** to open Log Analytics and view or run the function code.
2. Select **Use in editor** to open Log Analytics with the parser name ready to add to your custom query.

    

#### Create a playbook from a template

Create a playbook from a template.

1. Select the **Content name** link of the playbook.
2. Choose the template and select **Create playbook**.
3. After the playbook is created, the active playbook is shown in the **Created content** column.
4. Select the active playbook **1 item** link to manage the playbook.

    

## Find the support model for your content

Each solution and standalone content item shows its support model in the **Support** box on its details pane. The box lists either **Microsoft** or a partner name. For example:



When you contact support, you might need the publisher, provider, or plan ID for your solution. Find these details on the **Usage information & support** tab of the details page.
