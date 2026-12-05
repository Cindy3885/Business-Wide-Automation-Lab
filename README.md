# VANTIQ – Business Workflow Automation System

## Project Overview

VANTIQ Business Workflow Automation is a practical business automation project designed to demonstrate how small businesses can streamline administrative processes across different business functions.

The project combines Google Forms, Google Sheets, Google Apps Script, Make and Gmail to demonstrate how business information can be captured, processed, monitored and communicated through automated workflows.

The system covers six operational areas:

- Customer administration.
- Supplier administration.
- Purchasing administration.
- Finance administration.
- HR administration.
- Project coordination.

The project demonstrates how accessible digital tools can reduce repetitive administration, improve information management, support communication and create more consistent business processes.

## Business Scenario

VANTIQ Business Solutions is a fictional company used to demonstrate connected business workflows.

The system addresses common operational requirements, including:

- Capturing and managing customer enquiries.
- Creating supplier follow-up records.
- Notifying management about purchase approval requests.
- Notifying finance about submitted expenses.
- Supporting employee onboarding administration.
- Identifying overdue project tasks and notifying responsible personnel.
- Maintaining structured records of workflow activity.

## Technologies Used

- **Google Forms** – Customer enquiry capture.
- **Google Sheets** – Business registers and information management.
- **Google Apps Script** – Custom workflow automation and business logic.
- **Make** – Visual automation workflows connecting Google Sheets and Gmail.
- **Gmail** – Automated email notifications.
- **JavaScript** – Automation scripting.
- **GitHub** – Source code management and project documentation.

---

## Automated Workflows

### 1. Customer Administration – Enquiry Management

Customers submit their information through a Google Form.

The form collects:

- Customer name.
- Company name.
- Email address.
- Enquiry details.

**Google Enquiry Form**

![Google Enquiry Form](google_form.png)

#### Automatic Enquiry Registration

When a new form response is submitted, Google Apps Script automatically:

- Detects the new submission.
- Generates a unique enquiry reference.
- Records the submission date.
- Transfers customer information into the Enquiries register.
- Assigns an initial status of New.
- Sets the initial assignee to Unassigned.
- Calculates a follow-up date two days after receipt.
- Marks the original form response as Processed.

**Enquiries Register**

![Enquiries Register](enquiries_1.png)

**Enquiries Register – Additional View**

![Enquiries Register Additional View](enquiries_2.png)

#### Automatic Follow-up Task Creation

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

**Follow-up Register**

![Follow-up Register](followups_1.png)

#### Follow-up Status Monitoring

A separate Apps Script function checks follow-up dates and updates task statuses.

The system identifies:

- Pending – Follow-up date is in the future.
- Due Today – Follow-up date matches the current date.
- Overdue – Follow-up date has passed.
- Completed – Completed tasks are preserved and excluded from automatic status changes.

The monitoring function was tested manually using past and future follow-up dates. The status successfully changed from Pending to Overdue and returned to Pending after the test date was restored.

#### Trigger Configuration

An installed Google Apps Script form-submit trigger automatically runs the enquiry-processing workflow whenever a new Google Form response is received.

**Apps Script Trigger Configuration**

![Apps Script Trigger Configuration](triggers.png)

#### Apps Script Implementation

The Apps Script source code is included in the repository as `Code.gs`.

The script contains:

- `onOpen()` – Creates a custom VANTIQ Automation menu.
- `onFormSubmit(e)` – Detects new form submissions.
- `processResponseRow()` – Creates enquiry and follow-up records.
- `processNewEnquiries()` – Manually processes outstanding submissions.
- `checkFollowUps()` – Checks follow-up dates and updates task statuses.
- `checkSupplierFollowUps()` – Checks supplier response dates and updates supplier follow-up statuses.

**Google Apps Script Implementation**

![Google Apps Script Code](code_gs.png)

---

### 2. Supplier Administration – Supplier Follow-up Alerts

A supplier register was created in Google Sheets to track quotation requests, expected response dates and supplier follow-up statuses.

The supplier register includes:

- Supplier ID.
- Supplier name.
- Contact email.
- Request details.
- Request date.
- Expected response date.
- Order status.
- Follow-up status.
- Alert sent status.

#### Supplier Automation Workflow

A Make scenario connects Google Sheets and Gmail.

The workflow:

1. Searches the Suppliers register for records with an Overdue follow-up status.
2. Sends an email notification containing the supplier and request details.
3. Updates the supplier register to record that an alert was sent.

The workflow was tested successfully using a fictional supplier record. The email notification was received and the Alert Sent field was updated.

**Supplier Register**

![Supplier Register](supplier_register.png)

**Supplier Automation Workflow**

![Supplier Automation Workflow](supplier_automation_workflow_make.png)

**Supplier Overdue Filter**

![Supplier Overdue Filter](supplier_overdue_filter_make.png)

**Supplier Email Alert**

![Supplier Email Alert](supplier_email_alert.png)

---

### 3. Purchasing Administration – Purchase Approval Notifications

A Purchasing register was created to capture internal purchase requests and track their approval status.

The register includes:

- Purchase ID.
- Request date.
- Requested by.
- Supplier.
- Item or service.
- Estimated cost.
- Business reason.
- Approval status.
- Notification status.

#### Purchase Approval Automation

A Make scenario connects the Purchasing register to Gmail.

The workflow:

1. Searches for purchase requests with a Pending approval status.
2. Sends an email notification containing the purchase request details.
3. Updates the Purchasing register to record that the notification was sent.

The demonstration shows how management can be notified when a purchase request requires review.

**Purchase Approval Register**

![Purchase Approval Register](purchase_approval_register.png)

**Purchase Approval Make Workflow**

![Purchase Approval Workflow](purchase_approval_make.png)

**Purchase Approval Email**

![Purchase Approval Email](purchase_approval_email.png)

---

### 4. Finance Administration – Expense Submission Notifications

An Expenses register was created to capture and monitor submitted business expenses.

The register includes:

- Expense ID.
- Submission date.
- Submitted by.
- Expense category.
- Description.
- Amount.
- Payment status.
- Notification status.

#### Expense Notification Automation

A Make scenario connects the Expenses register to Gmail.

The workflow:

1. Searches for expense records with a Pending payment status.
2. Sends an email notification containing the expense details.
3. Updates the Expenses register to record that the notification was sent.

The demonstration shows how expense submissions can be brought to the attention of finance personnel without manually checking the spreadsheet.

**Expense Register**

![Expense Register](expense_register.png)

**Expense Automation Workflow**

![Expense Automation Workflow](expense_workflow_make.png)

**Expense Submission Email**

![Expense Submission Email](expense_submission_email.png)

---

### 5. HR Administration – Employee Onboarding Notifications

An HR Onboarding register was created to organise new employee information and track onboarding requirements.

The register includes:

- Employee ID.
- Start date.
- Employee name.
- Job title.
- Department.
- Manager.
- Onboarding status.
- Document status.
- Notification status.

#### Employee Onboarding Automation

A Make scenario connects the HR Onboarding register to Gmail.

The workflow:

1. Searches for employee records with a New onboarding status.
2. Sends an email notification containing the employee and onboarding details.
3. Updates the HR register to record that the notification was sent.

The email notification highlights onboarding requirements and outstanding employee documents.

**HR Onboarding Register**

![HR Onboarding Register](hr_register.png)

**HR Onboarding Make Workflow**

![HR Onboarding Workflow](hr_workflow_make.png)

**HR Onboarding Email**

![HR Onboarding Email](hr_email.png)

---

### 6. Project Coordination – Overdue Task Alerts

A Project Tasks register was created to demonstrate task monitoring and overdue notifications.

The register includes:

- Task ID.
- Project name.
- Task description.
- Assigned to.
- Due date.
- Priority.
- Task status.
- Notification status.

#### Project Task Alert Automation

A Make scenario connects the Project Tasks register to Gmail.

The workflow:

1. Searches for tasks with an Overdue status.
2. Sends an email alert containing the task details, assigned person, due date and priority.
3. Updates the Project Tasks register to record that the notification was sent.

This demonstrates how overdue work can be identified and brought to the attention of the responsible personnel.

**Project Tasks Register**

![Project Tasks Register](project_tasks_register.png)

**Project Task Make Workflow**

![Project Task Workflow](tasks_workflow_make.png)

**Overdue Task Email Alert**

![Overdue Task Email](tasks_email.png)

---

## How the Make Automations Work

The five Make demonstrations use a consistent three-stage workflow:

1. **Google Sheets – Search Rows:** Finds records that meet specified conditions.
2. **Gmail – Send an Email:** Sends a notification using information retrieved from the spreadsheet.
3. **Google Sheets – Update a Row:** Updates the corresponding record to indicate that the notification was sent.

![All Automations](all_automations.png)

The workflows demonstrate the use of:

- Spreadsheet connections.
- Search filters and conditions.
- Dynamic field mapping.
- Email notifications.
- Row number mapping.
- Automated spreadsheet updates.
- Multi-step workflow design.

Each scenario was tested using Make's Run once function.

## Key Features

- Automated customer enquiry processing.
- Unique enquiry and task reference generation.
- Automatic transfer of customer information.
- Automatic follow-up task creation.
- Follow-up date calculation.
- Follow-up status monitoring.
- Supplier response tracking.
- Supplier overdue email alerts.
- Purchase approval notifications.
- Expense submission notifications.
- Employee onboarding notifications.
- Outstanding document visibility.
- Overdue project task alerts.
- Automated notification status updates.
- Custom VANTIQ Automation menu in Google Sheets.
- Connected multi-step automation demonstrations using Make.

## Business Value

The project demonstrates how small businesses can improve administrative efficiency by automating repetitive processes across different departments.

Potential benefits include:

- Less manual data capturing.
- More consistent business records.
- Improved customer enquiry management.
- Better supplier follow-up visibility.
- Faster communication about purchase approvals.
- Improved visibility of submitted expenses.
- More organised employee onboarding.
- Better awareness of outstanding project tasks.
- Reduced reliance on manually checking spreadsheets.
- More structured business administration.
- Improved coordination between operational functions.

## Skills Demonstrated

- Business process analysis.
- Business workflow design.
- Workflow automation.
- Google Workspace.
- Google Apps Script.
- JavaScript fundamentals.
- Make automation platform.
- Gmail integration.
- Spreadsheet-based data management.
- Google Forms integration.
- Form-to-spreadsheet automation.
- Conditional filtering and search logic.
- Dynamic data mapping.
- Multi-step automation design.
- Email notification workflows.
- Task and follow-up management.
- Business process improvement.
- Functional testing and troubleshooting.
- Technical documentation.

## Project Scope and Limitations

This project is a functional portfolio demonstration using fictional business information and accessible digital tools.

The customer enquiry workflow uses Google Forms, Google Sheets and Google Apps Script. The form-submit trigger is configured and has successfully processed test submissions.

The customer follow-up monitoring function and supplier follow-up status function were tested manually. Recurring time-driven triggers have not been configured.

The five Make scenarios demonstrate supplier administration, purchasing, finance, HR and project coordination workflows. They were successfully tested manually using the Run once function.

The Make scenarios have not been activated on recurring schedules. The email notifications were sent to a test inbox during development.

The project does not currently include:

- Scheduled recurring Make scenarios.
- Automatic WhatsApp notifications.
- Automatic customer email acknowledgements.
- A complete purchase approval or payment processing system.
- Full employee onboarding document collection.
- A complete project management application.

The VANTIQ CRM demonstration is a separate portfolio project and is not directly integrated with this Google Sheets automation.

The project demonstrates functional workflow automation rather than a fully deployed enterprise business management platform.

## Project Status

**Completed – Six business workflow demonstrations implemented and tested.**

The project demonstrates practical automation across customer administration, supplier administration, purchasing, finance, HR and project coordination using Google Workspace, Google Apps Script, Make and Gmail.

It provides practical evidence of business process analysis, workflow design, automation configuration, data management, testing and process improvement.

---

Created by Cindy Swigelaar

