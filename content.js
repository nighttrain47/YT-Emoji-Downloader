(() => {
  const IMG_SELECTOR = 'img[src*="yt3.ggpht.com"], img[src*="yt3.googleusercontent.com"]';

  // 1. Khu vực quyền lợi hội viên (huy hiệu & emoji) hoặc bảng chọn emoji
  const PERK_SELECTORS = [
    'ytd-sponsorships-perk-renderer',
    'ytd-sponsorships-loyalty-badges-renderer',
    'ytd-sponsorships-perks-renderer',
    'yt-emoji-picker-category-renderer'
  ].join(', ');

  // 2. Các hộp thoại YouTube đang mở (bao gồm cả hộp thoại "Gói hội viên mở ra vô vàn lợi ích!" khi đã đăng ký hội viên)
  const DIALOG_SELECTORS = [
    'ytd-sponsorships-offer-renderer',
    'tp-yt-paper-dialog',
    '[role="dialog"]',
    'yt-dialog-view-model'
  ].join(', ');

  // Các vùng chắc chắn không phải emoji/huy hiệu (thanh bên, header, avatar kênh/người dùng, danh sách hội viên...)
  const EXCLUDED_SELECTORS = [
    'ytd-guide-renderer',
    'ytd-mini-guide-renderer',
    'ytd-masthead',
    'ytd-recognition-shelf-renderer',
    'ytd-sponsorships-offer-header-renderer',
    'yt-page-header-renderer',
    'ytd-c4-tabbed-header-renderer',
    'yt-avatar-shape',
    'yt-decorated-avatar-view-model',
    'yt-avatar-stack-view-model',
    '#avatar',
    '.avatar',
    '#channel-header'
  ].join(', ');

  function isVisible(el) {
    if (!el || el.closest('[hidden]') || el.getAttribute('aria-hidden') === 'true') {
      return false;
    }
    const style = window.getComputedStyle(el);
    return style.display !== 'none' && style.visibility !== 'hidden';
  }

  let candidateImgs = Array.from(document.querySelectorAll(PERK_SELECTORS))
    .flatMap((container) => Array.from(container.querySelectorAll(IMG_SELECTOR)));

  // Fallback: quét bên trong hộp thoại đang mở (hỗ trợ cả giao diện đã đăng ký hội viên /membership)
  let usedDialogFallback = false;
  if (candidateImgs.length === 0) {
    const openDialogs = Array.from(document.querySelectorAll(DIALOG_SELECTORS)).filter(isVisible);
    candidateImgs = openDialogs.flatMap((dialog) => Array.from(dialog.querySelectorAll(IMG_SELECTOR)));
    usedDialogFallback = true;
  }

  const results = new Map();

  candidateImgs.forEach((img) => {
    const src = img.src || '';
    if (!src || img.closest(EXCLUDED_SELECTORS)) {
      return;
    }

    // Loại bỏ avatar kênh/người dùng (thường có -no-rj) và ảnh banner ngang
    if (src.includes('-no-rj')) {
      return;
    }
    if (img.naturalWidth > 0 && img.naturalHeight > 0 && img.naturalWidth / img.naturalHeight > 1.5) {
      return;
    }

    // Khi dùng fallback hộp thoại, bỏ qua ảnh minh họa/avatar cỡ lớn (> 96px hiển thị)
    if (usedDialogFallback) {
      const rect = img.getBoundingClientRect();
      if (rect.width > 96 || rect.height > 96) {
        return;
      }
    }

    // Chuẩn hóa URL lên 512x512
    let highResUrl = src
      .replace(/=w\d+-h\d+/g, '=w512-h512')
      .replace(/=s\d+/g, '=s512');

    if (!highResUrl.includes('=w512-h512') && !highResUrl.includes('=s512')) {
      highResUrl = highResUrl.split('=')[0] + '=w512-h512-c-k-nd';
    }

    // Lọc trùng theo URL gốc (tránh trùng khi YouTube dùng cả =w24-h24 và =s32 cho cùng 1 ảnh)
    const baseUrl = src.split('=')[0];
    if (!results.has(baseUrl)) {
      results.set(baseUrl, {
        url: highResUrl,
        alt: img.alt || 'emoji'
      });
    }
  });

  function getChannelName() {
    const selectors = [
      'yt-page-header-renderer h1',
      'ytd-c4-tabbed-header-renderer #channel-name yt-formatted-string#text',
      'ytd-video-owner-renderer ytd-channel-name yt-formatted-string#text'
    ];

    for (const selector of selectors) {
      const elements = document.querySelectorAll(selector);
      for (const el of elements) {
        if (el.closest('[hidden]') || el.offsetParent === null) {
          continue;
        }
        const text = el.textContent?.trim();
        if (text) {
          return text;
        }
      }
    }

    const ogTitle = document.querySelector('meta[property="og:title"]')?.content?.trim();
    if (ogTitle) {
      return ogTitle;
    }

    return document.title.replace(/\s*-\s*YouTube\s*$/i, '').trim() || 'youtube-channel';
  }

  return {
    channelName: getChannelName(),
    emojis: Array.from(results.values())
  };
})();
