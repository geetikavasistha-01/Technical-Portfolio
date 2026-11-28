export const LXL_DFIR_001_REPORT = `# DIGITAL FORENSIC EXAMINATION REPORT

## LXL-DFIR-001 — Corporate Insider Data Transfer

**Client:** Asterion Technologies Pvt. Ltd. *(fictional)*  
**System examined:** AST-WKS-0471 — Windows 11 ARM64, domain-joined workstation  
**Examiner:** Aditya Pandey  
**Report date:** 12 November 2026  
**Case opened:** 17 October 2026  
**Incident date:** 30 October 2026  

> **SIMULATED / ACADEMIC CASE — NOT FOR LEGAL USE**
>
> This report relates to a simulated case constructed for training and assessment. No real person, company or data is involved. It is not a legal document and does not describe any real event.

---

## 1. EXECUTIVE SUMMARY

**The question asked.** Does the available digital evidence establish unauthorised access, collection, transfer, or attempted concealment of corporate data during the subject's notice period?

**What the examination established.**

1. **Four company files were opened** on AST-WKS-0471 on 30 October 2026 between 16:35 and 16:39 IST, three of them from a folder marked CONFIDENTIAL and one from a folder marked RESTRICTED.
2. **A copy of those files was assembled** in a non-standard folder, \`C:\\Users\\rahul.mehta\\Documents\\Backup\`, between 16:41 and 16:42 IST, and compressed into a **password-protected 7-Zip archive at 16:48:47**.
3. **Three items were copied to a removable USB device** between 16:56:28 and 16:56:52 IST — the archive and two of the four staged spreadsheets. **The two PDF documents were not copied.**
4. **The archive was uploaded to an external web service at 17:03:41 IST**, and **the file the service received is byte-for-byte identical** — SHA-256 \`9c75f0db…037074b\` — to the copy on the USB device, and its four internal members are byte-for-byte identical to the four files still present on the workstation.
5. **A 424-byte email with no attachment** was sent from the subject's corporate account to an address at a different company at 17:01:01 IST, subject *"Atlas — for your review"*.
6. **The staging folder was deleted at 17:06:37.579 IST** using a method that bypasses the Recycle Bin.

**What the examination did not establish.**

- **Who was at the keyboard.** The evidence attributes activity to an account, a session, a device and a browser. It does not identify a human being.
- **Motive.** The pattern is equally consistent with deliberate targeting and with an urgent, legitimate deadline. Both are recorded.
- **That the email carried data.** It did not. The email evidences an external communication only.
- **The identity of the external recipient.**

**Confidence.** The principal transfer findings are assessed **HIGH**, resting on hash equality between three independently-recorded sources. Attribution to a *person* is assessed **UNDETERMINED** and is not asserted anywhere in this report.

**What the client may state.** That a company archive and two company spreadsheets left the workstation by two independent routes and were found on a USB device; that the archive was uploaded to an external service; and that the staging folder was deleted. The client may not state, on this evidence alone, that the subject personally performed these acts or intended harm.

---

## 2. BACKGROUND

### 2.1 Case background

Asterion Technologies Pvt. Ltd. is a fictional technology company. The subject, Rahul Mehta (employee AST-0471), a Senior Product Engineer, resigned and was serving a notice period. The client's concern was that confidential material was being removed before the employment ended. AST-WKS-0471 was surrendered for examination.

The environment — the workstation, the removable device, the mail server, the cloud service and every document — was **constructed for this exercise**. The incident itself was executed by the examiner on 30 October 2026 in a controlled sequence, with a contemporaneous record made before the examination began. That record is the ground truth against which this examination was later tested.

### 2.2 Objectives

> Does the available digital evidence establish unauthorised access, collection, transfer, or attempted concealment of corporate data during the subject's notice period?

### 2.3 Scope

**In scope.** The workstation image; one removable USB device; a network capture taken across the incident window; the mail server's record of one message; the cloud service's access log and the artefact it received.

**Out of scope, deliberately.** Memory acquisition of a live system; the subject's personal devices; the recipient organisation; the subject's home network; any device not connected to AST-WKS-0471. **This report makes no finding on any matter outside this list,** and the exclusion is stated so that the report cannot be read as having examined them.

### 2.4 Regulatory context

Asterion would be required to report a cyber security incident to **CERT-In within six hours** under the IT Act and the 2022 directions. The **Digital Personal Data Protection Act 2023** breach notification obligations under s.8(6) and Rule 7 commence **13 May 2027** and were **not in force** at the date of this incident; any reference to them is forward-looking. This is a forensic examination, not a legal opinion: the report states what the evidence establishes, and the client's counsel determines what must be filed.

---

## 3. EVIDENCE

### 3.1 Inventory

| Ref | Description | Acquired | Integrity |
|---|---|---|---|
| **E-001** | Full physical image of AST-WKS-0471 storage, 50 GB raw | 31 Oct 2026 | \`57ac362d…f9ea5c\` |
| **E-002** | Full physical image of the USB device, 57 GB \`dd\` | 31 Oct 2026 | \`2ae0d727…130f29\` |
| **E-003** | Network capture, incident window, 218 packets | 30 Oct 2026 | \`92545c31…9ad0cc\` |
| **E-004** | Incident email (\`a143595a…e6085\`), control message, mail server log | 30 Oct 2026 | per-file in manifest |
| **E-008** | Cloud service: access log (\`2df6a57e…c3f905\`) and stored artefact (\`9c75f0db…037074b\`) | 30 Oct 2026 | both recorded |
| **E-011** | Derived Windows artefacts from E-001: registry hives, \`$MFT\`, \`$UsnJrnl\`, event logs, ShellBags | extracted | per-file in manifest |

Numbers E-005, E-006 and E-007 were allocated and retired without acquisition; **no directory exists for them**, because an empty directory cannot be distinguished from a lost exhibit. E-009 (browser profile) remains **reserved and unallocated** — the 22–23 October browsing window it was reserved for has not been acquired. E-011 was reserved prospectively and **has since been acquired**; its per-file hashes are in the manifest.

### 3.2 Acquisition methods

**E-001 and E-002 — physical imaging.** Both source volumes were **unmounted at the operating-system level before imaging** and remained unmounted throughout. Each image was verified by comparing the SHA-256 of the source device against the SHA-256 of the image. The USB device was imaged with \`dd\` because the device is a UAS mass-storage device presenting a single FAT32 volume; a linear physical read captures the partition table, boot sector, both FATs and all clusters, which is what a filesystem-level examination requires.

**No hardware write-blocker was used.** The procedure relied on software unmounting. This is a genuine limitation (§9.2) and is not mitigated by any claim to the contrary.

**E-003 — live capture.** Taken on the host-only network interface during the incident window, snaplen 524288, 218 packets, **0 dropped by the kernel**. Hashed at 17:16 IST on 30 October, **before the file was opened, copied or examined**.

### 3.3 Integrity verification — three checkpoints

| Exhibit | 1. At acquisition | 2. Before examination | 3. At report |
|---|---|---|---|
| E-001 | \`57ac362d…f9ea5c\` | same | same |
| E-002 | \`2ae0d727…130f29\` | same (12 Nov 2026) | same |
| E-003 | \`92545c31…9ad0cc\` (17:16, 30 Oct) | same | same |

**E-002 is the exhibit whose integrity was previously in doubt and is now settled.** On 31 October a hash disagreement was recorded between the device and its image. The cause was established as **the source volume having been mounted read-write while the image was being taken**, proved by repeating the acquisition with the volume unmounted and obtaining an exact match. **The original mismatch is disclosed, not removed from the record**; see §9.2.

### 3.4 Chain of custody

Full form at Appendix C. Every transfer of every exhibit is recorded with date, time, from, to and purpose. The CHAIN_OF_CUSTODY entries for E-002 record the 31 October mismatch and its resolution.

---

## 4. METHODOLOGY

### 4.1 Examination environment

Examination was conducted on an Apple Silicon host running macOS, with Windows 11 ARM64 guests under VMware Fusion. Artefact extraction used The Sleuth Kit and \`pytsk\`-based tooling; event log parsing used \`python-evtx\`; hive parsing used \`regipy\`; archive extraction used \`py7zr\`; packet analysis used \`tshark\`; timeline work used Plaso.

**These are statements of description.** Every tool whose output supports a finding appears in §5 with the specific test that validated it. **No finding in this report depends on a tool that was not tested against a known value.**

### 4.2 Approach

**The examination was question-driven, not tool-driven.** Eighteen questions were fixed **before** examination began (Appendix F) and were not altered afterwards. Tools were selected to answer a question; no tool was run to see what it would produce.

### 4.3 Order of volatility

Volatile data (network traffic) was preserved first, then removable media, then disk artefacts, in accordance with RFC 3227. In this case E-003 was captured live on the incident day; E-001 and E-002 were imaged on 31 October, after the workstation had already been powered down.

### 4.4 Analysis techniques, and what was expected before looking

| Artefact class | Examined with | Expected to yield | Actually yielded |
|---|---|---|---|
| \`$MFT\` | Sleuth Kit \`fls\`, \`istat\` | File creation, modification, inode numbers | Inode map; staging folder **123225**; originals 154479/154337/154335/154481 |
| \`$UsnJrnl:$J\` | \`usn_parse.py\` (custom, skip-zero optimisation) | Change journal: creates, renames, deletes **by name** | **324,908 records**, 739 relevant; the deletion and its name |
| Sysmon Operational | \`evtx_window.py\` (custom) | Process creation with command lines; file creates; file deletes | **113,755 records**; the 7-Zip command line **including the password**; 5 delete events |
| Security / System | \`evtx_window.py\` | Logons and session boundaries | **Two** LogonIds; scheduled-task execution |
| Registry | \`regipy\` | Device identification, mount history, USB removal | \`MountedDevices\`, \`MountPoints2\`, \`USB\` key removal timestamp |
| Filesystem (USB) | Sleuth Kit \`fls\`, \`icat\` | Filenames, timestamps, deleted entries | Three copied files; a **deleted \`probe.txt\`** still in the directory entry |
| Network capture | \`tshark\` | Session timing and byte counts | SMTP session, HTTP POST, a refused-port loop |
| Archive | \`py7zr\` | Contents of the container | **All four members, each matching an original** |

---

## 5. TOOL VALIDATION

### 5.1 Validation approach

**A tool is validated when it has been shown to produce the correct answer on data whose correct answer is already known.** Version numbers, vendor reputation and popularity are not validation. For each tool used to support a finding, a test was constructed with a known outcome and the tool's output compared against it.

### 5.2 The anchor: device identity recovered from two independent parsers

Before any evidence existed, the removable device's identifying values were **recorded from the physical device** — volume label, volume serial and geometry. After imaging, those values were recovered from the image by two unrelated methods:

- the **partition table**, read directly from the image's byte offsets; and
- the **FAT32 boot sector**, parsed by The Sleuth Kit.

Both returned the recorded values. **A parser that invented plausible output could not reproduce a value it had never seen.**

### 5.3 Known-value tests

| Tool | Version | Test | Known value | Outcome |
|---|---|---|---|---|
| The Sleuth Kit (\`fls\`, \`icat\`, \`mmls\`, \`fsstat\`) | 4.12 | Recover volume identity from E-002 | recorded pre-acquisition | **match** |
| \`usn_parse.py\` (custom) | in-repo | Parse \`$J\`; skip 4 KB zero blocks | record count vs. raw scan | **match**, 324,908 |
| \`evtx_window.py\` (custom) | in-repo | Window extraction across 3 logs | seen/showed/unparseable counts reconciled | **0 unparseable** of 113,755 |
| \`py7zr\` | 1.1.4 | Round-trip an archive with a known password; then with a wrong one | correct password succeeds, wrong fails | **both as expected** |
| \`py7zr\` | 1.1.4 | Decrypt E-002's archive and hash members | hashes of the four originals | **4/4 match** |
| \`tshark\` | 4.x | Byte counts vs. server log | \`bytes_in\` 8,529 vs \`bytes_stored\` 8,296 | **consistent** |
| \`regipy\` | current | Device keys present/absent | physically observed state | **match** |

### 5.4 Tools not validated, and the consequence

**\`python-evtx\`** was validated against output volume and parse success, but its timestamp format differs from the ISO-8601 convention (it emits \`2026-10-18 12:53:30\`, space-separated). **All times were re-parsed and cross-checked against a second artefact class before use**; the two independent records agree to the millisecond (§7.3). *Consequence: no finding is downgraded.*

**Plaso** produced the working super-timeline, but **no finding in this report rests on Plaso output alone**; each is corroborated by a primary artefact read directly from the image.

---

## 6. FINDINGS

### 6.1 Q1 — Devices connected during the notice period

**Finding.** One removable storage device was connected to AST-WKS-0471 on 30 October 2026, appearing as drive **E:**, and it was in use from approximately 16:33 to 17:10 IST. **No other removable device was connected during the period examined.**

**Evidence.** The device's filesystem shows \`System Volume Information\` created at 16:05:26 and a macOS metadata directory \`.fseventsd\` at 16:33:32 — the moment the device was presented to the host. Windows-side mount records and the device's own directory timestamps place the mount at **16:33:37**, five seconds after the macOS write. **The device was removed at 17:10:35**, recorded in the registry.

**Two logons, one session — a point of attribution.** Two interactive logons are recorded on 30 October: \`0x109b61f\` at 16:31:46, which carries only the shell, and \`0x1286858\` at 16:32:38, which carries **all of the incident activity**. **Findings in this report are attributed to the session that carries the activity, not to the user account in general.**

### 6.2 Q2 — Device identification

**Finding.** The device can be identified by its **volume serial, filesystem geometry and volume label**, all recovered from the image. It **cannot** be identified from \`Enum\\USBSTOR\`, and the absence of that key is **expected, not suspicious**.

**Evidence.** The device is a **USB Attached SCSI (UAS) mass-storage device**. Windows records UAS devices under the SCSI device classes; it does **not** create a per-device \`USBSTOR\` entry for them.

> **Deliberate omission:** the device's hardware serial is **not reproduced in this report.** It is recorded in the case file and available to the client on request.

### 6.3 Q3 — Files accessed, and from where

**Finding.** Four files were opened on the workstation on 30 October 2026, all between 16:35 and 16:39 IST. **Three came from a folder marked CONFIDENTIAL and one from a folder marked RESTRICTED.** None came from the SHARED folder.

| File | Source folder | Classification | Opened | Closed |
|---|---|---|---|---|
| \`Project_Atlas_Strategy.pdf\` | \`04_Restricted\` | RESTRICTED | ~16:35 | — |
| \`Client_Master_List.xlsx\` | \`03_Confidential\` | CONFIDENTIAL | 16:36:00 | 16:36:33 |
| \`Q4_Financial_Model.xlsx\` | \`03_Confidential\` | CONFIDENTIAL | 16:37:30 | 16:38:03 |
| \`Source_Code_Architecture.pdf\` | \`04_Restricted\` | RESTRICTED | 16:38:36 | 16:39:16 |

#### 6.3.1 Folder navigation recovered from ShellBags

| Folder node | Record last written (IST) | Child entries recorded in that node |
|---|---|---|
| \`This PC\` | **30 Oct 16:56:26** | \`C:\\\`, \`E:\\\` |
| \`C:\\\` | **30 Oct 16:32:53** | \`Tools\`, **\`Asterion\`**, \`Windows\` |
| \`C:\\Asterion\` | **30 Oct 16:41:22** | \`01_Projects\`, \`02_Shared\`, **\`03_Confidential\`**, **\`04_Restricted\`** |
| \`C:\\Asterion\\01_Projects\` … \`04_Restricted\` | 21 Oct 18:43–18:44 | *(individual entries)* |
| user \`Documents\` | **30 Oct 16:41:11** | **\`Backup\`** |
| \`Documents\\Backup\` | **30 Oct 16:54:41** | **\`Atlas_backup.7z\`** |
| \`E:\\\` | **30 Oct 16:56:26** | *(removable volume)* |

### 6.4 Q4 — Consistency with the established working pattern

**Finding.** The access pattern on 30 October **is not consistent with the pattern recorded in the pre-collection baseline**, but the baseline is **thin**, and this finding is assessed **LOW-MEDIUM** confidence.

### 6.5 Q5 — Whether files were copied from their original locations

**Finding.** All four files were copied from their original folders into a staging folder. **The originals were not moved or deleted; they remained in place.**

### 6.6 Q6 — Collection staged in a non-standard location

**Finding.** A folder \`Documents\\Backup\` was created at **16:40:15.490 IST** and four files were copied into it between **16:41:13.006 and 16:42:14.880 IST** (inode **123225**).

### 6.7 Q7 — Whether an archive was created, and what can be established about its contents

**Finding.** A password-protected 7-Zip archive was created at **16:48:47.643 IST** containing **exactly the four files staged in §6.6**. Each file inside the archive is **byte-for-byte identical** to its original on the workstation.

| Member | Size | SHA-256 | Identical to original on E-001 |
|---|---|---|---|
| \`Client_Master_List.xlsx\` | 5,237 B | \`e16242e6…52a81f\` | **yes** |
| \`Q4_Financial_Model.xlsx\` | 5,175 B | \`f24be0c7…04743f\` | **yes** |
| \`Project_Atlas_Strategy.pdf\` | 2,434 B | \`47492af2…e4d3c24\` | **yes** |
| \`Source_Code_Architecture.pdf\` | 2,212 B | \`63b612bb…78ed1c2f\` | **yes** |

**Total 15,058 bytes**, compressed to **8,296 bytes** using \`LZMA2:14\` with \`7zAES\` encryption. \`Vendor_Contracts_Summary.docx\` and \`Salary_Bands_2026.xlsx\` are **absent**.

> **Credential-handling note.** The archive password and cloud-service password recovered during this examination are recorded in the case file and **deliberately redacted from this report**.

### 6.8 Q8 — What the timing and selectivity suggest

**Finding.** Of the files available in the four company folders, **four were staged and three were transferred**; the two PDFs were **staged but not transferred to removable media**, while being **included in the archive that was uploaded to the cloud**. The three USB copies are spaced **~12 seconds apart, 24.2 seconds in total**.

### 6.9 Q9 — Whether files were transferred to removable media

**Finding.** Three items were copied to the USB device between **16:56:28.595 and 16:56:52.806 IST**, established by correlating Sysmon EID 11, FAT32 timestamps, file hashes, and preserved modification times.

### 6.10 Q10 — Which specific files, individually identified

| File | Size | SHA-256 | Equals original on E-001 |
|---|---|---|---|
| \`Atlas_backup.7z\` | 8,296 B | \`9c75f0db…037074b\` | **equals the cloud upload** |
| \`Client_Master_List.xlsx\` | 5,237 B | \`e16242e6…52a81f\` | **yes** |
| \`Q4_Financial_Model.xlsx\` | 5,175 B | \`f24be0c7…04743f\` | **yes** |

### 6.11 Q11 — Whether data was transmitted by email, and what was attached

**Finding.** A **424-byte** message was transmitted from \`rahul.mehta@asterion.example\` to \`s.varma@novaedge.example\` at **17:01:01 IST**, subject *"Atlas — for your review"*. **No file was attached to it** (established by size comparison against a 415-byte text-only control message).

### 6.12 Q12 — Whether the email evidence establishes a human sender

**Finding. No.** An account is not a person; a client is not a human.

### 6.13 Q13 — Whether data was transmitted to an external network service

**Finding. Yes.** An 8,529-byte HTTP \`POST /upload\` was made from AST-WKS-0471 to \`172.16.167.1:8080\` at **17:03:41.119 IST**, storing **8,296 bytes** with SHA-256 \`9c75f0db…037074b\`.

| Object | Exhibit | Method | SHA-256 |
|---|---|---|---|
| Original on the workstation | E-001 | \`icat\`, inode **123858** | \`9c75f0db…037074b\` |
| Copy on the removable device | E-002 | \`icat\`, inode **17** | \`9c75f0db…037074b\` |
| Copy retained by the service | E-008 | \`shasum\`, direct | \`9c75f0db…037074b\` |

### 6.14 Q14 — Whether the cloud evidence establishes authorship

**Finding. No.** The packet capture shows a personal webmail address authenticating over unencrypted HTTP. A session is not an identity.

### 6.15 Q15 — Whether there was an attempt to remove or conceal evidence

**Finding.** The staging folder was deleted at **17:06:37.579 IST** (corroborated to the millisecond by \`$UsnJrnl\` and Sysmon EID 23) by a method bypassing the Recycle Bin, and \`places.sqlite\` (\`moz_places\`) holds no row for \`172.16.167.1:8080\`. **The archive itself was not deleted from the USB device.** Assessed **MEDIUM-HIGH**.

### 6.16 Q16 — Whether apparently suspicious activity is attributable to system or scheduled processes

**Finding.** A scheduled task (\`AtlasBackup\`) fired at **16:45:28 IST** as \`SYSTEM\` (\`LastTaskResult = 2\`, no files copied) and is **system activity**, not user activity.

### 6.17 Q17 — Fact, inference, and undetermined

| # | Proposition | Status | Basis |
|---|---|---|---|
| 1 | Four identified files were opened on AST-WKS-0471 on 30 Oct 2026, 16:35–16:39 | **FACT** | Shell items, jump lists, \`$MFT\` |
| 1a | \`C:\\Asterion\`, \`Documents\\Backup\` and \`E:\\\` were navigated in Explorer on 30 Oct 2026 | **FACT** | ShellBags (\`BagMRU\`), §6.3.1 |
| 2 | \`Documents\\Backup\` was created at 16:40:15.490 and four files copied into it | **FACT** | \`$UsnJrnl\`, Sysmon 11 |
| 3 | Password-protected archive created at 16:48:47.643 containing those four files | **FACT** | Sysmon 1, decryption, 4/4 hash match |
| 4 | Three items copied to USB device at 16:56:28–16:56:52 | **FACT** | Sysmon 11, FAT timestamps, hashes |
| 5 | USB copy of archive is byte-identical to cloud upload | **FACT** | SHA-256 equality |
| 6 | 424-byte message with no attachment sent at 17:01:01 | **FACT** | Three records, incl. SMTP dialogue |
| 7 | Staging folder deleted at 17:06:37.579 | **FACT** | \`$UsnJrnl\` + Sysmon, to the ms |
| 8 | Corporate data left the workstation by two routes | **FACT** | Items 4, 5 and 6 together |
| 9 | Email was notification for the upload rather than delivery | **INFERENCE — MEDIUM** | Timing, no attachment, subject |
| 10 | Selection of files was deliberate | **INFERENCE — MEDIUM** | Selectivity at two levels |
| 11 | Deletion was an attempt to conceal | **INFERENCE — MEDIUM** | Order, Recycle-Bin bypass |
| 12 | Subject personally performed these acts | **UNDETERMINED** | Account ≠ person |
| 13 | Subject intended to harm the company | **UNDETERMINED** | No evidence of motive |
| 14 | Material reached recipient named in email | **UNDETERMINED** | Outside Asterion boundary |

---

## 7. TIMELINE AND CORRELATION (30 OCTOBER 2026)

| IST | UTC | Event | Source |
|---|---|---|---|
| 16:04:38 | 10:34:38 | USB device registered with the host | registry |
| 16:05:26 | 10:35:26 | \`System Volume Information\` created on device | FAT |
| 16:31:46 | 11:01:46 | Interactive logon, LogonId \`0x109b61f\` | Security 4624 |
| 16:32:38 | 11:02:38 | Second logon, \`0x1286858\` — carries all incident activity | Security 4624 |
| 16:33:37 | 11:03:37 | Device mounted as \`E:\` | registry + FAT |
| 16:35–16:39 | 11:05–11:09 | Four documents opened and closed | Shell items |
| 16:40:15.490 | 11:10:15.490 | Staging folder \`Documents\\Backup\` created | \`$UsnJrnl\` |
| 16:41:13–16:42:14 | 11:11:13–11:12:14 | Four files copied to staging | Sysmon 11 |
| 16:45:28 | 11:15:28 | Scheduled task fires as SYSTEM, result 2 | task log |
| **16:48:47.643** | 11:18:47.643 | **\`7z a -t7z -p<redacted>\` executed** | Sysmon 1 |
| 16:48:48.336 | 11:18:48.336 | Archive written, 8,296 B | \`$UsnJrnl\` |
| 16:56:28–16:56:52 | 11:26:28–11:26:52 | Three items copied to \`E:\` | Sysmon 11 + FAT |
| **17:01:01.642** | 11:31:01.642 | **SMTP session opens; 424 B message sent** | PCAP + Sent mbox |
| **17:03:41.119** | 11:33:41.119 | **\`POST /upload\` → 200, 8,529 B (8,296 B stored)** | PCAP + access log |
| **17:06:37.579** | 11:36:37.579 | **Staging folder deleted (5 events)** | \`$UsnJrnl\` + Sysmon 23 |
| 17:10:35 | 11:40:35 | Device removed | registry |
| 17:13:32 | 11:43:32 | Session ended — user logoff (\`4647\`) | Security |

---

## 8. ADMISSIBILITY — BHARATIYA SAKSHYA ADHINIYAM, 2023

Section 63 BSA 2023 replaced s.65B of the Indian Evidence Act (effective **1 July 2024**), requiring a two-part certificate (Part A by custodian, Part B by expert) disclosing hash values and algorithm. **In this simulated examination no lawful custodian exists, and no certificate is produced or claimed.**

---

## 9. LIMITATIONS

- **No hardware write-blocker was used**; software unmounting was the control (the 31 Oct E-002 mismatch was resolved by re-imaging unmounted: \`2ae0d727…130f29\`).
- **Workstation imaged after power-down**; volatile memory unavailable (compensated in part by live PCAP E-003).
- **Sysmon EID 26 not enabled**; deletion proven by \`$UsnJrnl\` and Sysmon EID 23, though deleting process is unrecorded.
- **\`$SI\` / \`$FN\` timestamp variance** is an artefact of scenario document ageing, not subject anti-forensics.
- **Pre-existing non-case media** (\`.Spotlight-V100\`, \`.fseventsd\`, \`$OrphanFiles/DATA\`) and examiner pre-flight items are disclosed and excluded.

---

## 10. CONCLUSION

Company documents were selected from classification-marked folders, staged, compressed into a password-protected archive, and removed via **two independent routes** (USB device and external HTTP upload) carrying the **byte-identical 8,296-byte archive** (\`9c75f0db…037074b\`). The staging folder was deleted bypassing the Recycle Bin. Attribution to a human operator, motive, and external receipt remain **UNDETERMINED** on digital artefacts alone.

---

## 11. EXAMINER'S DECLARATION

I declare that this examination was conducted by me; that the evidence was acquired, handled and stored as documented in the chain of custody; that the tools used are identified in §5 with the tests performed against known values; that findings are distinguished from inferences and both from undetermined matters; and that discrepancies between sources are recorded rather than resolved in favour of a preferred narrative.

**Aditya Pandey** — Examiner · Date: 12 November 2026

---

\`SIMULATED / ACADEMIC CASE — NOT FOR LEGAL USE\`
`;
