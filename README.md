# VANTIQ – Business Workflow Automation System

## Project Overview

VANTIQ Business Workflow Automation is a practical business automation project designed to streamline customer enquiry management and follow-up processes.

Built using Google Forms, Google Sheets and Google Apps Script, the system automates the movement of customer information from initial enquiry submission to enquiry registration, follow-up task creation and status monitoring.

The project demonstrates how accessible digital tools can be connected to improve everyday business operations, reduce repetitive administration and create more consistent workflows.

## Business Scenario

VANTIQ Business Solutions is a fictional company used to demonstrate a connected business workflow.

The system addresses three operational requirements:

- Capturing incoming customer enquiries.
- Creating structured enquiry records and follow-up tasks.
- Monitoring follow-up dates and identifying overdue actions.

## Technologies Used

- Google Forms – Customer enquiry capture.
- Google Sheets – Enquiry register and follow-up management.
- Google Apps Script – Workflow automation and business logic.
- JavaScript – Automation scripting.
- GitHub – Source code management and project documentation.

## Automated Workflow

### 1. Customer Enquiry Capture

Customers submit their information through a Google Form.

The form collects:

- Customer name.
- Company name.
- Email address.
- Enquiry details.

![Google Enquiry Form](google_form.png)

### 2. Automatic Enquiry Registration

When a new form response is submitted, Google Apps Script automatically:

- Detects the new submission.
- Generates a unique enquiry reference.
- Records the submission date.
- Transfers customer information into the Enquiries register.
- Assigns an initial status of New.
- Calculates a follow-up date two days after receipt.
- Marks the original form response as Processed.

![Enquiries Register](enquiries_1.png)

![Enquiries Register – Additional View](enquiries_2.png)

### 3. Automatic Follow-up Task Creation

For every successfully processed enquiry, the system creates a corresponding task in the Follow-ups register.

Each task includes:

- Unique task reference.
- Related enquiry reference.
- Customer and company details.
- Follow-up date.
- Suggested follow-up action.
- Assigned employee.
- Task status.

New follow-up tasks are automatically assigned a Pending status.

![Follow-up Register](follow_ups_1.png)

### 4. Follow-up Status Monitoring

A separate Apps Script function checks follow-up dates and updates task statuses.

The system identifies:

- **Pending:** Follow-up date is in the future.
- **Due Today:** Follow-up date matches the current date.
- **Overdue:** Follow-up date has passed.
- **Completed:** Completed tasks are preserved and excluded from automatic status changes.

The monitoring function was tested manually using past and future follow-up dates. The status successfully changed from Pending to Overdue and returned to Pending after the test date was restored.

### 5. Trigger Configuration

An installed Google Apps Script form-submit trigger automatically runs the enquiry-processing workflow whenever a new Google Form response is received.

![Apps Script Trigger Configuration](triggers.png)

### 6. Apps Script Implementation

The complete Apps Script source code is included in the repository as `Code.gs`.

The script contains:

- `onOpen()` – Creates a custom VANTIQ Automation menu.
- `onFormSubmit(e)` – Detects new form submissions.
- `processResponseRow()` – Creates enquiry and follow-up records.
- `processNewEnquiries()` – Manually processes outstanding submissions.
- `checkFollowUps()` – Checks follow-up dates and updates task statuses.

![Google Apps Script Code](code_gs.png)

## Key Features

- Automated Google Form submission processing.
- Unique enquiry and task reference generation.
- Automatic transfer of customer information.
- Automatic follow-up task creation.
- Follow-up date calculation.
- Automated task status monitoring.
- Duplicate processing protection.
- Manual processing option for outstanding submissions.
- Custom VANTIQ Automation menu in Google Sheets.

## Business Value

This workflow demonstrates how small businesses can improve administrative efficiency through practical automation.

Potential benefits include:

- Less manual data capturing.
- More consistent enquiry records.
- Reduced risk of forgetting customer follow-ups.
- Better visibility of outstanding tasks.
- Improved organisation of customer information.
- More structured customer enquiry management.

## Skills Demonstrated

- Business process analysis.
- Workflow design and automation.
- Google Workspace.
- Google Apps Script.
- JavaScript fundamentals.
- Spreadsheet-based data management.
- Form-to-spreadsheet workflow design.
- Task and follow-up management.
- Process improvement.
- Functional testing and troubleshooting.
- Technical documentation.

## Project Scope and Limitations

This is a functional demonstration built using Google Workspace and fictional business information.

The form-submit trigger is configured and has successfully processed test submissions.

The follow-up monitoring function has been tested manually. A recurring daily trigger has not yet been configured.

The system does not currently send automatic emails, WhatsApp messages or customer notifications.

The VANTIQ CRM demonstration is a separate portfolio project and is not directly integrated with this Google Sheets automation.

## Project Status

**Completed – Core workflow and three automation functions tested.**

This project demonstrates a practical approach to connecting digital tools and automating everyday business processes.

---

**Created by Cindy Swigelaar**

Independent Business Operations & Digital Solutions Provider


