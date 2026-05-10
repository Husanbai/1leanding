// =====================================================
// ИНСТРУКЦИЯ ПО НАСТРОЙКЕ GOOGLE SHEETS
// =====================================================
// 1. Открой Google Sheets: https://sheets.new
// 2. Создай лист с заголовками в строке 1:
//    A1: Дата    B1: ФИО    C1: Телефон
//
// 3. Перейди: Расширения → Apps Script
// 4. Вставь весь код ниже (замени содержимое файла)
// 5. Нажми «Сохранить» (💾)
// 6. Нажми «Развернуть» → «Новое развертывание»
//    - Тип: Веб-приложение
//    - Выполнять как: Я
//    - Кто имеет доступ: Все
// 7. Нажми «Развернуть» → скопируй URL
// 8. Вставь URL в index.html в строку:
//    const SHEET_URL = 'ВСТАВЬ_СЮДА_URL_ИЗ_GOOGLE_APPS_SCRIPT';
// =====================================================

function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Добавляем заголовки, если лист пустой
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Дата', 'ФИО', 'Телефон']);
      sheet.getRange(1, 1, 1, 3).setFontWeight('bold');
    }

    // Парсим данные из запроса
    var data = JSON.parse(e.postData.contents);

    // Записываем в таблицу
    sheet.appendRow([
      data.date  || new Date().toLocaleString('ru-RU'),
      data.name  || '',
      data.phone || ''
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

// Для тестирования через браузер (GET-запрос)
function doGet(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();

    // Добавляем заголовки, если лист пустой
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(['Дата', 'ФИО', 'Телефон']);
      sheet.getRange(1, 1, 1, 3).setFontWeight('bold');
    }

    var name  = e.parameter.name  || '';
    var phone = e.parameter.phone || '';
    var date  = e.parameter.date  || new Date().toLocaleString('ru-RU');

    sheet.appendRow([date, name, "'" + phone]);

    return ContentService
      .createTextOutput(JSON.stringify({ status: 'ok' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (err) {
    return ContentService
      .createTextOutput(JSON.stringify({ status: 'error', message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
