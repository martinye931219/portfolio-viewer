# 🔍 观察池

> 数据来源：investment-system/portfolio/watchlist.json
> 更新时间：每日收盘后自动同步

## 📊 概览统计

| 指标 | 数值 |
|------|------|
| 观察股票总数 | 约80只 |
| AI算力 | XX只 |
| 机器人 | XX只 |
| 光模块 | XX只 |
| 液冷 | XX只 |
| 商业航天 | XX只 |
| 化工 | XX只 |
| 其他 | XX只 |

## 📈 行业分类

<!-- 各分类折叠面板 -->

## 🔔 近期高信号股票

> signal_count_30d ≥ 3 或 T-score ≥ 70

<div id="high-signal-list">
  <p>加载中...</p>
</div>

## 📝 pending_review 待审股票

<div id="pending-review-list">
  <p>加载中...</p>
</div>

<script>
async function loadWatchlist() {
  try {
    const res = await fetch('/watchlist.json');
    if (!res.ok) throw new Error('获取失败');
    const data = await res.json();

    // 高信号股票
    const highSignal = data.filter(s =>
      (s.signal_count_30d >= 3) || (s.T_score >= 70)
    ).sort((a, b) => (b.T_score || 0) - (a.T_score || 0));

    const signalHTML = highSignal.length ? `<table><thead><tr><th>股票</th><th>代码</th><th>板块</th><th>T-score</th><th>30天信号数</th></tr></thead><tbody>` +
      highSignal.map(s => `<tr><td>${s.name}</td><td>${s.code}</td><td>${s.sector}</td><td>${s.T_score || '-'}</td><td>${s.signal_count_30d || 0}</td></tr>`).join('') +
      `</tbody></table>` : '<p>暂无高信号股票</p>';
    document.getElementById('high-signal-list').innerHTML = signalHTML;

    // 待审股票
    const pending = data.filter(s => s.pending_review);
    const pendingHTML = pending.length ? `<table><thead><tr><th>股票</th><th>代码</th><th>板块</th><th>信号摘要</th></tr></thead><tbody>` +
      pending.map(s => `<tr><td>${s.name}</td><td>${s.code}</td><td>${s.sector}</td><td>${s.signal_summary || '-'}</td></tr>`).join('') +
      `</tbody></table>` : '<p>暂无待审股票</p>';
    document.getElementById('pending-review-list').innerHTML = pendingHTML;

  } catch (e) {
    document.getElementById('high-signal-list').innerHTML = '<p style="color:red">数据加载失败，请确认 watchlist.json 已放置于 public/ 目录</p>';
    document.getElementById('pending-review-list').innerHTML = '';
  }
}
loadWatchlist();
</script>