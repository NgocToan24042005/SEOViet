/**
 * SEOViet – nhận thông tin khách từ form website, lưu vào Google Sheet
 * và gửi email báo khách mới cho chủ Sheet.
 *
 * Cách dùng: dán toàn bộ file này vào Tiện ích mở rộng → Apps Script
 * của Google Sheet, rồi Triển khai → Ứng dụng web (xem HUONG-DAN.md).
 */

const SHEET_NAME = 'Khách hàng'
const SEND_EMAIL = true // đổi thành false nếu không muốn nhận email
const HEADERS = ['Thời gian', 'Họ tên', 'Số điện thoại', 'Doanh nghiệp', 'Gói quan tâm', 'Trang gửi', 'Trạng thái']

function doPost(e) {
  const lock = LockService.getScriptLock()
  lock.tryLock(10000)
  try {
    const data = JSON.parse((e && e.postData && e.postData.contents) || '{}')

    // Ô bẫy chống spam: người thật không nhìn thấy nên luôn để trống
    if (data.website) return reply({ ok: true })

    const name = clean(data.name, 100)
    const phone = String(data.phone || '').replace(/[^\d+]/g, '').slice(0, 15)
    const business = clean(data.business, 150)
    const plan = clean(data.plan, 60) || 'Chưa chắc, cần tư vấn'
    const page = clean(data.page, 200)

    if (!name || !/^(\+?84|0)\d{8,10}$/.test(phone)) {
      return reply({ ok: false, error: 'invalid' })
    }

    const sheet = getSheet()
    // Dấu ' giữ nguyên số 0 ở đầu số điện thoại
    sheet.appendRow([new Date(), name, "'" + phone, business, plan, page, 'Mới'])

    if (SEND_EMAIL) {
      MailApp.sendEmail({
        to: Session.getEffectiveUser().getEmail(),
        subject: 'SEOViet – Khách mới: ' + name + ' (' + phone + ')',
        body:
          'Có khách vừa để lại thông tin trên website:\n\n' +
          'Họ tên: ' + name + '\n' +
          'Số điện thoại: ' + phone + '\n' +
          'Doanh nghiệp: ' + (business || '(không ghi)') + '\n' +
          'Gói quan tâm: ' + plan + '\n\n' +
          'Xem danh sách: ' + SpreadsheetApp.getActiveSpreadsheet().getUrl(),
      })
    }

    return reply({ ok: true })
  } catch (err) {
    return reply({ ok: false, error: 'server' })
  } finally {
    lock.releaseLock()
  }
}

/** Mở link ứng dụng web trên trình duyệt sẽ thấy dòng này = đã chạy. */
function doGet() {
  return ContentService.createTextOutput('SEOViet form đang hoạt động.')
}

function getSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet()
  let sheet = ss.getSheetByName(SHEET_NAME)
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME)
    sheet.appendRow(HEADERS)
    sheet.setFrozenRows(1)
    sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight('bold').setBackground('#d9e8ff')
    sheet.setColumnWidths(1, HEADERS.length, 170)
  }
  return sheet
}

/** Cắt độ dài và chặn công thức (=, +, -, @) bị chèn vào Sheet. */
function clean(value, max) {
  const s = String(value || '').trim().slice(0, max)
  return /^[=+\-@]/.test(s) ? "'" + s : s
}

function reply(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON)
}
