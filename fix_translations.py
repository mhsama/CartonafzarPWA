import io

# Read the file
with open('D:\\Tss\\CartonafzarPWA\\src\\i18n\\translations.ts', 'r', encoding='utf-8') as f:
    content = f.read()

# Fix chart section garbled Persian (lines 88-96)
old_chart = '''"chart.loading": "در حال بارگذاری...", "ط¯ط± ط­ط§ظ„ ط¨ط§ط±ع¯ط°ط§ط±غŒ ظ†ظ…ظˆط¯ط§ط±...",
  "chart.error": "ط®ط·ط§ ط¯ط± ط¨ط§ط±ع¯ط°ط§ط±غŒ ط¯ط§ط¯ظ‡â€Œظ‡ط§غŒ ظ†ظ…ظˆط¯ط§ط±",
  "chart.type": "ظ†ظˆط¹ ظ†ظ…ظˆط¯ط§ط±",
  "chart.bar": "ظ†ظ…ظˆط¯ط§ط± ظ…غŒظ„ظ‡â€Œط§غŒ",
  "chart.line": "ظ†ظ…ظˆط¯ط§ط± ط®ط·غŒ",
  "chart.pie": "ظ†ظ…ظˆط¯ط§ط± ط¯ط§غŒط±ظ‡â€Œط§غŒ",
  "chart.exportPDF": "ط®ط±ظˆط¬غŒ PDF",
  "chart.exporting": "ط¯ط± ط­ط§ظ„ ط®ط±ظˆط¬غŒ...",
  "chart.exportError": "ط®ط·ط§ ط¯ط± ط®ط±ظˆط¬غŒ PDF",'''

new_chart = '''"chart.loading": "در حال بارگذاری...",
  "chart.error": "خطا در بارگذاری نمودار",
  "chart.type": "نوع نمودار",
  "chart.bar": "نمودار میله‌ای",
  "chart.line": "نمودار خطی",
  "chart.pie": "نمودار دایره‌ای",
  "chart.exportPDF": "صدور CSV",
  "chart.exporting": "در حال صدور CSV...",
  "chart.exportError": "خطا در صدور CSV",'''

content = content.replace(old_chart, new_chart)

# Fix Fee section - garbled Persian to proper Persian
old_fee_start = '  // Fee \\n'
new_fee_start = '  // Fee \\n'

# Find and replace the Fee section - need to find what's actually there
# Let's check what remains garbled

with open('D:\\Tss\\CartonafzarPWA\\src\\i18n\\translations.ts', 'w', encoding='utf-8') as f:
    f.write(content)

print('Chart section fixed')