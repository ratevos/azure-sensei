# Education device enrollment with Automated Device Enrollment and Intune - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/solutions/education/tutorial-school-deployment/enroll-ios-ade  
> Microsoft doc last updated: 2024-05-02


Automated Device Enrollment through Apple School Manager is designed to simplify all parts of iOS devices lifecycle, from initial deployment through end of life. Using cloud-based services, Automated Device Enrollment can reduce the overall costs for deploying, managing, and retiring devices.

From the user's perspective, it only takes a few simple operations to make their device ready to use. The only interaction required from the end user is to set their language and regional settings, connect to a network, and depending on the profile type - verify their credentials. Everything beyond that is automated.

There are two types of enrollment:

- **User affinity**. This enrollment type is designed for devices that have only one user. In this scenario, the user is prompted for credentials during enrollment.
- **No user affinity**. This enrollment type is designed for shared devices and is common in lower grades. In this scenario, no credentials are required to enroll the device. For iPad devices, a configuration called Shared iPad can be applied that allows users to log in with their Managed Apple ID or use a temporary session.

For more information on configuring Automated Device Enrollment, see:

# [Intune](#tab/intune)
[Set up automated device enrollment in Intune](https://learn.microsoft.com/en-us/intune/device-enrollment/apple/setup-automated-ios).

# [Intune For Education](#tab/intune-for-education)
[Set up iOS device management](https://learn.microsoft.com/en-us/en-us/intune-education/setup-ios-device-management)

---
