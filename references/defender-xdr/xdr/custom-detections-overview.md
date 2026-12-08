# Overview of custom detections in Microsoft Defender XDR - Microsoft Defender XDR

> Source: https://learn.microsoft.com/en-us/defender-xdr/custom-detections-overview  
> Microsoft doc last updated: unknown


With custom detections, you can proactively monitor for and respond to various events and system states, including suspected breach activity and misconfigured endpoints. Custom detections are customizable detection rules that automatically trigger alerts and response actions.

Custom detections work with [advanced hunting](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-overview), which provides a powerful, flexible query language that covers a broad set of event and system information from your network. You can set them to run at regular intervals, generating alerts and taking response actions whenever there are matches. You can create custom detection rules from the advanced hunting query editor or directly from the custom detection rules list.

Custom detections provide:

- Alerts for rule-based detections built from advanced hunting queries
- Automatic response actions

Optimizing your queries in custom detection rules is important in avoiding time-outs and ensuring efficiency. There are several resources available that provide guidance on optimizing your queries in [Advanced hunting query best practices](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-best-practices).

## Manage custom detections as code (Preview)

You can manage custom detection rules as code in a GitHub or Azure DevOps repository using the Microsoft Security BICEP extension. Deploy custom detections through Microsoft Sentinel Repositories for automatic sync, or use BICEP CLI for custom pipelines. For more information, see [Deploy custom detection rules as code](https://learn.microsoft.com/en-us/en-us/azure/sentinel/ci-cd-custom-content#deploy-custom-detection-rules-as-code-preview).
