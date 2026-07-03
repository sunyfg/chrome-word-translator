const CONFIG_KEY = 'config';

// === Toggle ===
const toggle = document.getElementById('enableToggle');

toggle.addEventListener('change', async () => {
  await chrome.storage.local.set({
    [CONFIG_KEY]: { enabled: toggle.checked },
  });
});

// === Clear cache ===
const clearBtn = document.getElementById('clearCacheBtn');
const cacheInfo = document.getElementById('cacheInfo');

clearBtn.addEventListener('click', async () => {
  // Save config before clearing
  const { config } = await chrome.storage.local.get(CONFIG_KEY);

  await chrome.storage.local.clear();

  // Restore config
  if (config) {
    await chrome.storage.local.set({ [CONFIG_KEY]: config });
  }

  cacheInfo.textContent = '缓存已清空';
  clearBtn.textContent = '已清空 ✓';
  setTimeout(() => {
    clearBtn.textContent = '清空翻译缓存';
  }, 1500);
});

// === Init ===
async function init() {
  const { config } = await chrome.storage.local.get(CONFIG_KEY);
  toggle.checked = config?.enabled !== false;

  // Cache count
  const all = await chrome.storage.local.get(null);
  const cacheCount = Object.keys(all).filter((k) => k !== CONFIG_KEY).length;
  cacheInfo.textContent = `已缓存 ${cacheCount} 条翻译`;
}

init();
