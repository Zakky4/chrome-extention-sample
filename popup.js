// 現在アクティブなタブの情報を取得
chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
  const tab = tabs[0];
  const pageTitle = tab.title || "タイトルが取得できませんでした";
  
  // タイトルを表示
  const titleElement = document.getElementById('title');
  titleElement.textContent = pageTitle;
});

