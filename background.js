// 拡張機能のアイコンがクリックされたときの処理
chrome.action.onClicked.addListener((tab) => {
  // 現在アクティブなタブのタイトルを取得
  const pageTitle = tab.title || "タイトルが取得できませんでした";
  
  // アラートでタイトルを表示
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: (title) => {
      alert(`ページタイトル: ${title}`);
    },
    args: [pageTitle]
  });
});

