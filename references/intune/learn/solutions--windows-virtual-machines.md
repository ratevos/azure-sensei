# Using Windows Virtual Machines with Microsoft Intune - Microsoft Intune

> Source: https://learn.microsoft.com/en-us/intune/solutions/windows-virtual-machines  
> Microsoft doc last updated: 2026-11-19


Intune supports managing virtual machines (VMs) that run Windows Enterprise with certain limitations. Intune management doesn't depend on or interfere with Azure Virtual Desktop management of the same virtual machine.

## Enrollment

- Don't use Intune to manage on-demand, session-host virtual machines, also known as *non-persistent virtual desktop infrastructure* (VDI). You must enroll each VM when you create it. Also, regularly deleting VMs creates orphaned device records in Intune until you [clean up](https://learn.microsoft.com/en-us/intune/governance/configure-cleanup-rules) them.
- Windows Autopilot self-deploying and pre-provisioning deployment types aren't supported because they require a physical Trusted Platform Module (TPM).
- Out of Box Experience (OOBE) enrollment isn't supported on non-persistent VMs that you can only access by using RDP, such as VMs that are hosted on Azure. This restriction means:

    - Windows Autopilot and Commercial OOBE aren't supported.
    - Enrollment Status Page isn't supported.

## Configuration

Intune doesn't support any configuration that uses a Trusted Platform Module or hardware management, including:

- [BitLocker settings](https://learn.microsoft.com/en-us/intune/device-configuration/overview#endpoint-protection)
- [Device Firmware Configuration Interface settings](https://learn.microsoft.com/en-us/intune/device-configuration/overview#bios-configuration-and-dfci)

## Reporting

Intune automatically detects virtual machines and reports them as *Virtual Machine* in the **Devices** &gt; **All devices** &gt; choose a device &gt; **Overview** &gt; **Model** field.

Deallocated virtual machines can contribute to noncompliant device reports because they're unable to [check in with the Intune service](https://learn.microsoft.com/en-us/intune/device-configuration/troubleshoot-device-profiles#policy-refresh-intervals).

## Retirement

If you only have RDP access, don't use the [Wipe action](https://learn.microsoft.com/en-us/intune/device-management/actions/wipe). The Wipe action deletes the virtual machine's RDP settings and prevents you from ever connecting again.

## Limitations

Intune doesn't support using a cloned image of a computer that is already enrolled. This limitation applies to both physical and virtual devices, such as Azure Virtual Desktop (AVD). When you replicate device enrollment or identity tokens between devices, Intune device enrollment or synchronization fails.

- For more information, see [Mobile device enrollment - Windows Client Management](https://learn.microsoft.com/en-us/en-us/windows/client-management/mobile-device-enrollment) and [Certificate authentication device enrollment - Windows Client Management](https://learn.microsoft.com/en-us/en-us/windows/client-management/certificate-authentication-device-enrollment).
- For information about disabling token roaming in AVD, see [Using Azure Virtual Desktop multi-session with Microsoft Intune](https://learn.microsoft.com/en-us/intune/solutions/azure-virtual-desktop-multi-session#prerequisites).
- For information about troubleshooting issues related to image cloning, see [Error hr 0x8007064c: The machine is already enrolled](https://learn.microsoft.com/en-us/en-us/troubleshoot/mem/intune/troubleshoot-windows-enrollment-errors#error-hr-0x8007064c-the-machine-is-already-enrolled).
