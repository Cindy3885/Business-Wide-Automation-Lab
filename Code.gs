function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('VANTIQ Automation')
    .addItem('Process Outstanding Enquiries', 'processNewEnquiries')
    .addItem('Check Follow-ups Now', 'checkFollowUps')
    .addToUi();
}

// AUTOMATION 1: Receive Google Form submissions
function onFormSubmit(e) {
  if (!e || !e.range) {
    throw new Error('This function must be triggered by a form submission.');
  }

  const sheet = e.range.getSheet();

  if (sheet.getName() !== 'Form Responses 1') return;

  processResponseRow(sheet, e.range.getRow());
}

// AUTOMATION 2: Create enquiry and follow-up records
function processResponseRow(sheet, rowNumber) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const enquirySheet = ss.getSheetByName('Enquiries');
  const followUpSheet = ss.getSheetByName('Follow-ups');

  if (!enquirySheet || !followUpSheet) {
    throw new Error('Enquiries or Follow-ups sheet is missing.');
  }

  if (!sheet.getRange(1, 6).getValue()) {
    sheet.getRange(1, 6).setValue('Automation Status');
  }

  const statusCell = sheet.getRange(rowNumber, 6);

  if (statusCell.getValue() === 'Processed') return;

  const response = sheet.getRange(rowNumber, 1, 1, 5).getValues()[0];

  const receivedDate = response[0] || new Date();
  const customerName = response[1];
  const companyName = response[2];
  const email = response[3];
  const details = response[4];

  if (!customerName) return;

  const timestamp = Utilities.formatDate(
    new Date(),
    Session.getScriptTimeZone(),
    'yyyyMMdd-HHmmss'
  );

  const enquiryId = 'VQ-' + timestamp;
  const taskId = 'TASK-' + timestamp;

  const followUpDate = new Date(receivedDate);
  followUpDate.setDate(followUpDate.getDate() + 2);

  enquirySheet.appendRow([
    enquiryId,
    receivedDate,
    customerName,
    companyName,
    email,
    details,
    'New',
    'Unassigned',
    followUpDate,
    'Processed'
  ]);

  followUpSheet.appendRow([
    taskId,
    enquiryId,
    customerName,
    companyName,
    followUpDate,
    'Contact customer to discuss enquiry and next steps.',
    'Unassigned',
    'Pending'
  ]);

  statusCell.setValue('Processed');
}

// Manually process outstanding form submissions
function processNewEnquiries() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Form Responses 1');

  if (!sheet) {
    throw new Error('Form Responses 1 could not be found.');
  }

  if (!sheet.getRange(1, 6).getValue()) {
    sheet.getRange(1, 6).setValue('Automation Status');
  }

  let processed = 0;

  for (let row = 2; row <= sheet.getLastRow(); row++) {
    const before = sheet.getRange(row, 6).getValue();

    processResponseRow(sheet, row);

    if (
      before !== 'Processed' &&
      sheet.getRange(row, 6).getValue() === 'Processed'
    ) {
      processed++;
    }
  }

  SpreadsheetApp.getUi().alert(
    processed + ' outstanding enquiries processed.'
  );
}

// AUTOMATION 3: Daily follow-up monitoring
function checkFollowUps() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('Follow-ups');

  if (!sheet) {
    throw new Error('Follow-ups sheet could not be found.');
  }

  const lastRow = sheet.getLastRow();

  if (lastRow < 2) return;

  const timezone = Session.getScriptTimeZone();
  const today = Utilities.formatDate(
    new Date(),
    timezone,
    'yyyy-MM-dd'
  );

  const data = sheet.getRange(2, 1, lastRow - 1, 8).getValues();

  let dueToday = 0;
  let overdue = 0;

  data.forEach((row, index) => {
    const followUpDate = row[4];
    const currentStatus = String(row[7]).trim();

    // Never change completed tasks
    if (currentStatus.toLowerCase() === 'completed') return;

    // Ignore empty or invalid dates
    if (!(followUpDate instanceof Date) ||
        isNaN(followUpDate.getTime())) return;

    const dueDate = Utilities.formatDate(
      followUpDate,
      timezone,
      'yyyy-MM-dd'
    );

    let newStatus;

    if (dueDate < today) {
      newStatus = 'Overdue';
      overdue++;
    } else if (dueDate === today) {
      newStatus = 'Due Today';
      dueToday++;
    } else {
      newStatus = 'Pending';
    }

    sheet.getRange(index + 2, 8).setValue(newStatus);
  });

  SpreadsheetApp.getUi().alert(
    'Follow-up check complete!\n\n' +
    'Due Today: ' + dueToday + '\n' +
    'Overdue: ' + overdue
  );
}


