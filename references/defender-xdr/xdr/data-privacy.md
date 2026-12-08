# Data retention and data security in Microsoft Defender XDR - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/data-privacy  
> Microsoft doc last updated: unknown


Microsoft Defender XDR integrates with several different Microsoft security services, which collect data using various technologies. Integrated services allow Microsoft Defender XDR to access their data for the purpose of identifying cross-product correlations.

## Collected data

Customer data collected from integrated services includes *processed data*, such as incidents and alerts, and *configuration data*, such as connector settings, rules, and so on.

## Data storage location

Microsoft Defender operates in Microsoft Azure data centers in the following geographical regions:

- **European Union**: North Europe and West Europe
- **United Kingdom**: UK South and UK West
- **United States**: East US 2 and Central US
- **Australia**: Australia East and Australia Southeast
- **Switzerland**: Switzerland North and Switzerland West
- **India**: Central India and South India
- **UAE**: UAE North and UAE Central

Once created, the Microsoft Defender tenant can't be moved to a different region. Your geographical region is shown in the Microsoft Defender portal, under **Settings &gt; Microsoft Defender XDR &gt; Account**.

Customer data stored by integrated services might also be stored in the following locations:

- The original location for the relevant service.
- A region defined by data storage rules of an integrated service, if Microsoft Defender shares data with that service.

## Data retention

Microsoft Defender data is retained for 180 days, and is visible across the Microsoft Defender portal during that time, except for in **Advanced hunting** queries. Cases are an exception and are not deleted.

In the Microsoft Defender portal's **Advanced hunting** page, Microsoft 365 E5 customers can query supported Microsoft Defender XDR data for up to 90 days. If Defender XDR data is streamed to [Microsoft Sentinel](https://learn.microsoft.com/en-us/en-us/azure/sentinel/microsoft-365-defender-sentinel-integration?toc=%2Fdefender-xdr%2Ftoc.json&amp;bc=%2Fdefender-xdr%2Fbreadcrumb%2Ftoc.json&amp;tabs=defender-portal), the available query period can be longer depending on the configured retention period.

Data continues to be retained and visible, even when a license is under a grace period or in suspended mode. At the end of any grace period or suspension, and no later than 180 days from a contract termination or expiration, data is deleted from Microsoft's systems and is unrecoverable.

Most Defender services also have a default data retention period of 180 days. More information on data retention period per product is found in relevant service docs.

## Data sharing

Microsoft Defender shares data among the following Microsoft products, also licensed by the customer. For customers in the Government Community Cloud (GCC), data sharing between government and commercial cloud environments may occur, depending on the location of the service offering.

- Microsoft Defender for Cloud
- Microsoft Defender for Identity
- Microsoft Defender for Endpoint
- Microsoft Defender for Cloud Apps
- Microsoft Defender for Office 365
- Microsoft Defender for IoT
- Microsoft Sentinel
- Microsoft Intune
- Microsoft Purview
- Microsoft Entra
- Microsoft Defender Vulnerability Management
- Microsoft Copilot for Security
