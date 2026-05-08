# 💼 持仓池

> 数据来源：investment-system/portfolio/holdings.json

## 总体状态

- 当前仓位：<span id="position-ratio">--</span>
- 现金比例：<span id="cash-ratio">--</span>
- 今日浮动盈亏：<span id="daily-pnl">--</span>

## 持仓明细

<div id="holdings-table">
  <p>加载中...</p>
</div>

<script>
async function loadHoldings() {
  try {
    const res = await fetch('/holdings.json');
    if (!res.ok) throw new Error('获取失败');
    const data = await res.json();

    // 更新总体状态
    if (data.summary) {
      document.getElementById('position-ratio').textContent = data.summary.position_ratio || '--';
      document.getElementById('cash-ratio').textContent = data.summary.cash_ratio || '--';
      document.getElementById('daily-pnl').textContent = data.summary.daily_pnl || '--';
    }

    // 渲染持仓明细
    const holdings = data.holdings || [];
    const tableHTML = holdings.length ? `<table><thead><tr>
      <th>股票</th><th>代码</th><th>仓位</th><th>成本</th>
      <th>现价</th><th>盈亏%</th><th>止损</th><th>止盈</th><th>状态</th>
    </tr></thead><tbody>` +
      holdings.map(h => {
        const pnl = h.pnl_pct || 0;
        const pnlClass = pnl >= 0 ? 'color:#2ea44f' : 'color:#cb2431';
        return `<tr>
          <td>${h.name}</td>
          <td>${h.code}</td>
          <td>${h.position}</td>
          <td>${h.cost}</td>
          <td>${h.price}</td>
          <td style="${pnlClass}">${pnl > 0 ? '+' : ''}${pnl.toFixed(2)}%</td>
          <td>${h.stop_loss || '-'}</td>
          <td>${h.take_profit || '-'}</td>
          <td>${h.status || '-'}</td>
        </tr>`;
      }).join('') + `</tbody></table>` : '<p>暂无持仓</p>';
    document.getElementById('holdings-table').innerHTML = tableHTML;

  } catch (e) {
    document.getElementById('holdings-table').innerHTML = '<p style="color:red">数据加载失败，请确认 holdings.json 已放置于 public/ 目录</p>';
  }
}
loadHoldings();
</script>