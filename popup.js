// Dùng browser API chuẩn của Firefox (fallback sang chrome nếu chạy trên Chromium)
const extApi = typeof browser !== 'undefined' ? browser : chrome;

document.addEventListener('DOMContentLoaded', async () => {
  const statusEl = document.getElementById('status');
  const gridEl = document.getElementById('emojiGrid');
  const downloadAllBtn = document.getElementById('downloadAllBtn');
  let foundEmojis = [];
  let safeChannelName = 'youtube-channel';

  function sanitizeFilename(name) {
    const cleaned = (name || '')
      .replace(/[<>:"/\\|?*\x00-\x1F\x7F]/g, '_')
      .replace(/\s+/g, ' ')
      .replace(/^[.\s_]+|[.\s_]+$/g, '')
      .slice(0, 60);

    if (!cleaned || /^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(cleaned)) {
      return 'youtube-channel';
    }
    return cleaned;
  }

  const [tab] = await extApi.tabs.query({ active: true, currentWindow: true });

  if (!tab || !tab.url || !tab.url.includes('youtube.com')) {
    statusEl.textContent = 'Vui lòng mở trang kênh YouTube và bật bảng Hội viên trước.';
    return;
  }

  try {
    const injectionResults = await extApi.scripting.executeScript({
      target: { tabId: tab.id },
      files: ['content.js']
    });

    const scanResult = injectionResults[0]?.result || {};
    foundEmojis = scanResult.emojis || [];
    safeChannelName = sanitizeFilename(scanResult.channelName);

    if (foundEmojis.length === 0) {
      statusEl.textContent = 'Không tìm thấy emoji nào. Hãy mở bảng "Tham gia" hoặc "Đặc quyền của bạn" trên kênh trước rồi thử lại.';
      return;
    }

    statusEl.textContent = `${safeChannelName}: tìm thấy ${foundEmojis.length} biểu tượng (512px):`;
    downloadAllBtn.disabled = false;

    foundEmojis.forEach((item, index) => {
      const card = document.createElement('div');
      card.className = 'item';

      const img = document.createElement('img');
      img.src = item.url;
      img.title = item.alt;

      const btn = document.createElement('button');
      btn.textContent = 'Tải về';
      btn.onclick = () => downloadImage(item.url, index + 1);

      card.appendChild(img);
      card.appendChild(btn);
      gridEl.appendChild(card);
    });
  } catch (err) {
    statusEl.textContent = 'Lỗi khi quét trang: ' + err.message;
  }

  downloadAllBtn.addEventListener('click', async () => {
    downloadAllBtn.disabled = true;
    const total = foundEmojis.length;

    for (let i = 0; i < total; i++) {
      statusEl.textContent = `Đang tải ${i + 1}/${total}... (giữ popup mở)`;
      try {
        await downloadImage(foundEmojis[i].url, i + 1);
      } catch (err) {
        console.error('Lỗi tải ảnh:', err);
      }
      if (i < total - 1) {
        await new Promise((resolve) => setTimeout(resolve, 150));
      }
    }

    statusEl.textContent = `Đã gửi tải xong ${total} biểu tượng (512px).`;
    downloadAllBtn.disabled = false;
  });

  function downloadImage(url, index) {
    const padLength = Math.max(2, String(foundEmojis.length).length);
    const paddedIndex = String(index).padStart(padLength, '0');
    const filename = `${safeChannelName}/${safeChannelName}_emoji_${paddedIndex}.png`;
    return extApi.downloads.download({
      url: url,
      filename: filename,
      conflictAction: 'uniquify',
      saveAs: false
    });
  }
});
