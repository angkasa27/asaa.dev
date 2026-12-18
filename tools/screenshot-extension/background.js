// Renders the tab as a 1366×768 window at 2× pixels, like the DevTools device
// toolbar, and saves a JPEG. Detaching the debugger undoes the emulation.
const shoot = async (tab) => {
  const target = { tabId: tab.id };
  await chrome.debugger.attach(target, "1.3");
  try {
    await chrome.debugger.sendCommand(
      target,
      "Emulation.setDeviceMetricsOverride",
      {
        width: 1366,
        height: 768,
        deviceScaleFactor: 2,
        mobile: false,
      },
    );
    // let the page lay itself out again at the new size
    await new Promise((resolve) => setTimeout(resolve, 800));
    const { data } = await chrome.debugger.sendCommand(
      target,
      "Page.captureScreenshot",
      {
        format: "jpeg",
        quality: 90,
      },
    );
    return data;
  } finally {
    await chrome.debugger.detach(target);
  }
};

chrome.action.onClicked.addListener(async (tab) => {
  const data = await shoot(tab);
  const name = new URL(tab.url).hostname.replace(/^www\./, "").split(".")[0];
  await chrome.downloads.download({
    url: `data:image/jpeg;base64,${data}`,
    filename: `${name}.jpg`,
    saveAs: true,
  });
});
