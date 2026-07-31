/* ==========================================================================
   TabiOptima Japan - Main JavaScript
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  // 1. ヒーローセクションのルート提案ウィジェット制御
  const widgetForm = document.getElementById('route-widget-form');
  const routeResult = document.getElementById('route-result');
  const resultText = document.getElementById('result-text');

  if (widgetForm) {
    widgetForm.addEventListener('submit', (e) => {
      e.preventDefault(); // ページリロードを防止

      // フォームの入力値を取得
      const days = document.getElementById('select-days').value;
      const pace = document.getElementById('select-pace').value;
      const theme = document.getElementById('select-theme').value;

      // 簡単なテキスト生成ロジック
      let recommendation = `【${days}日間 / ${pace}ペース】`;
      
      if (theme === 'culture') {
        recommendation += " 京都の歴史的名所と金沢の伝統工芸を巡る和のおすすめルート";
      } else if (theme === 'nature') {
        recommendation += " 富士山麓と箱根温泉で自然を満喫するリフレッシュルート";
      } else if (theme === 'food') {
        recommendation += " 大阪の食い倒れと東京の最新グルメスポット攻略ルート";
      } else {
        recommendation += " 定番の東京・京都・大阪を効率よく回る黄金ルート";
      }

      // 結果を表示
      resultText.textContent = recommendation + " が最適です！";
      routeResult.classList.add('active');
    });
  }

  // 2. ナビゲーション等のスムーズスクロール処理
  const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
  
  smoothScrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      
      if (targetId !== '#') {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
});