import React, { useMemo, useEffect, useState } from 'react';
import styled from 'styled-components';
import { useOrders } from '../contexts/OrdersContext';
import { useInventory } from '../contexts/InventoryContext';
import { sampleMenu } from '../data/sampleMenu';

const Container = styled.div`
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 1.5rem;
`;

const Card = styled.div`
  background: #fff;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  padding: 1.25rem;
`;

const Title = styled.h2`
  margin: 0 0 1rem;
  color: #2c3e50;
`;

// Lightweight SVG charts
const ChartWrap = styled.div`
  width: 100%;
  height: 220px;
`;

function LineChart({ points, color = '#667eea' }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf; const start = performance.now(); const dur = 700;
    const step = (ts) => {
      const t = Math.min(1, (ts - start) / dur);
      setProgress(t);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  const width = 520;
  const height = 220;
  const padding = 24;
  const xs = points.map((_, i) => i);
  const ys = points.map(p => p);
  const maxX = Math.max(1, ...xs);
  const maxY = Math.max(1, ...ys);
  const path = points
    .map((y, i) => {
      const xPos = padding + (i / maxX) * (width - padding * 2);
      const yPos = height - padding - ((y * progress) / maxY) * (height - padding * 2);
      return `${i === 0 ? 'M' : 'L'} ${xPos},${yPos}`;
    })
    .join(' ');
  return (
    <ChartWrap>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" aria-label="Line chart">
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#667eea" />
            <stop offset="100%" stopColor="#8e44ad" />
          </linearGradient>
          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="0" stdDeviation="3" floodColor="#667eea" floodOpacity="0.35" />
          </filter>
        </defs>
        {/* Gridlines */}
        {Array.from({ length: 4 }).map((_, i) => {
          const y = padding + i * ((height - padding * 2) / 3);
          return <line key={i} x1={padding} x2={width - padding} y1={y} y2={y} stroke="#ecf0f1" strokeWidth="1" />;
        })}
        {/* Axes */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#cfd8dc" strokeWidth="1.25" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#cfd8dc" strokeWidth="1.25" />
        {/* Line */}
        <path d={path} fill="none" stroke="url(#lineGrad)" strokeWidth="3" strokeLinecap="round" filter="url(#glow)" />
        {/* Markers */}
        {points.map((y, i) => {
          const xPos = padding + (i / maxX) * (width - padding * 2);
          const yPos = height - padding - ((y * progress) / maxY) * (height - padding * 2);
          return <circle key={i} cx={xPos} cy={yPos} r="3.5" fill="#ffffff" stroke="#667eea" strokeWidth="2">
            <title>{y} orders</title>
          </circle>;
        })}
      </svg>
    </ChartWrap>
  );
}

function BarChart({ data, color = '#27ae60' }) {
  const width = 520;
  const height = 220;
  const padding = 24;
  const max = Math.max(1, ...data.map(d => d.value));
  const barWidth = (width - padding * 2) / Math.max(1, data.length);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let raf; const start = performance.now(); const dur = 700;
    const step = (ts) => { const t = Math.min(1, (ts - start) / dur); setProgress(t); if (t < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <ChartWrap>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" aria-label="Bar chart">
        {/* Gridlines */}
        {Array.from({ length: 4 }).map((_, i) => {
          const y = padding + i * ((height - padding * 2) / 3);
          return <line key={i} x1={padding} x2={width - padding} y1={y} y2={y} stroke="#ecf0f1" strokeWidth="1" />;
        })}
        {/* Axes */}
        <line x1={padding} y1={height - padding} x2={width - padding} y2={height - padding} stroke="#cfd8dc" strokeWidth="1.25" />
        <line x1={padding} y1={padding} x2={padding} y2={height - padding} stroke="#cfd8dc" strokeWidth="1.25" />
        {data.map((d, i) => {
          const h = ((d.value || 0) / max) * (height - padding * 2);
          const x = padding + i * barWidth + 6;
          const y = height - padding - h * progress;
          return (
            <g key={d.label}>
              <defs>
                <linearGradient id={`bar_${i}`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={color} stopOpacity="0.95" />
                  <stop offset="100%" stopColor={color} stopOpacity="0.7" />
                </linearGradient>
              </defs>
              <rect x={x} y={y} width={barWidth - 12} height={h * progress} fill={`url(#bar_${i})`} rx="8" />
              {/* value label */}
              <text x={x + (barWidth - 12) / 2} y={y - 6} fontSize="10" fill="#607d8b" textAnchor="middle">{d.value}</text>
              <title>{`${d.label}: ${d.value}`}</title>
            </g>
          );
        })}
      </svg>
    </ChartWrap>
  );
}

function PieChart({ data, colors = ['#667eea', '#27ae60', '#f39c12', '#e74c3c', '#8e44ad'] }) {
  const size = 220;
  const radius = size / 2 - 8;
  const total = Math.max(1, data.reduce((s, d) => s + d.value, 0));
  let angle = -Math.PI / 2;
  const center = size / 2;
  const paths = data.map((d, i) => {
    const slice = (d.value / total) * Math.PI * 2;
    const x1 = center + radius * Math.cos(angle);
    const y1 = center + radius * Math.sin(angle);
    angle += slice;
    const x2 = center + radius * Math.cos(angle);
    const y2 = center + radius * Math.sin(angle);
    const large = slice > Math.PI ? 1 : 0;
    const p = `M ${center},${center} L ${x1},${y1} A ${radius},${radius} 0 ${large} 1 ${x2},${y2} Z`;
    const percent = Math.round((d.value / total) * 100);
    return <path key={i} d={p} fill={colors[i % colors.length]}>
      <title>{`${d.label}: ${d.value} (${percent}%)`}</title>
    </path>;
  });
  return (
    <ChartWrap>
      <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%" aria-label="Pie chart">
        {paths}
        {/* center label total */}
        <circle cx={center} cy={center} r={radius * 0.5} fill="#ffffff" opacity="0.9" />
        <text x={center} y={center} fontSize="14" fill="#2c3e50" textAnchor="middle" dominantBaseline="middle">{total}</text>
      </svg>
    </ChartWrap>
  );
}

// Horizontal bar chart for ranked lists
function HorizontalBarChart({ data, color = '#27ae60' }) {
  const width = 520;
  const rowHeight = 24;
  const padding = 24;
  const height = padding * 2 + data.length * (rowHeight + 10) - 10;
  const max = Math.max(1, ...data.map(d => d.value));
  return (
    <ChartWrap style={{ height }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" aria-label="Horizontal bar chart">
        {data.map((d, i) => {
          const y = padding + i * (rowHeight + 10);
          const w = ((d.value || 0) / max) * (width - padding * 2);
          return (
            <g key={d.label}>
              <text x={padding} y={y - 6} fontSize="11" fill="#607d8b">{d.label}</text>
              <rect x={padding} y={y} width={w} height={rowHeight} fill={color} rx="6" />
              <text x={padding + w + 6} y={y + rowHeight / 2 + 4} fontSize="11" fill="#607d8b">{d.value}</text>
            </g>
          );
        })}
      </svg>
    </ChartWrap>
  );
}

// Donut chart for shares (more compact and attractive)
function DonutChart({ data, colors = ['#667eea', '#27ae60', '#f39c12', '#e74c3c', '#8e44ad'] }) {
  const size = 240;
  const center = size / 2;
  const radius = size / 2 - 12;
  const inner = radius * 0.62;
  const total = Math.max(1, data.reduce((s, d) => s + d.value, 0));
  let angle = -Math.PI / 2;
  const [progress, setProgress] = React.useState(0);
  React.useEffect(() => {
    let raf; const start = performance.now(); const dur = 800;
    const step = (ts) => { const t = Math.min(1, (ts - start) / dur); setProgress(t); if (t < 1) raf = requestAnimationFrame(step); };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, []);
  const paths = data.map((d, i) => {
    const slice = (d.value / total) * Math.PI * 2 * progress;
    const x1 = center + radius * Math.cos(angle);
    const y1 = center + radius * Math.sin(angle);
    angle += slice;
    const x2 = center + radius * Math.cos(angle);
    const y2 = center + radius * Math.sin(angle);
    const large = slice > Math.PI ? 1 : 0;
    const outer = `M ${center},${center} L ${x1},${y1} A ${radius},${radius} 0 ${large} 1 ${x2},${y2} Z`;
    return <path key={i} d={outer} fill={colors[i % colors.length]} opacity={0.95} />;
  });
  return (
    <ChartWrap>
      <svg viewBox={`0 0 ${size} ${size}`} width="100%" height="100%" aria-label="Donut chart">
        {paths}
        {/* inner cutout */}
        <circle cx={center} cy={center} r={inner} fill="#ffffff" opacity="0.98" />
        <text x={center} y={center} fontSize="14" fill="#2c3e50" textAnchor="middle" dominantBaseline="middle">{total}</text>
      </svg>
    </ChartWrap>
  );
}

// Semi circular gauge for percentage (inventory health)
function SemiGauge({ valuePct }) {
  const width = 520;
  const height = 160;
  const cx = width / 2;
  const cy = height * 0.95;
  const r = Math.min(cx, cy) - 12;
  const start = Math.PI;
  const end = 2 * Math.PI;
  const angle = start + (end - start) * (valuePct / 100);
  const x1 = cx + r * Math.cos(start);
  const y1 = cy + r * Math.sin(start);
  const x2 = cx + r * Math.cos(end);
  const y2 = cy + r * Math.sin(end);
  const xVal = cx + r * Math.cos(angle);
  const yVal = cy + r * Math.sin(angle);
  const arcBg = `M ${x1} ${y1} A ${r} ${r} 0 0 1 ${x2} ${y2}`;
  const arcVal = `M ${x1} ${y1} A ${r} ${r} 0 ${valuePct > 50 ? 1 : 0} 1 ${xVal} ${yVal}`;
  return (
    <ChartWrap style={{ height }}>
      <svg viewBox={`0 0 ${width} ${height}`} width="100%" height="100%" aria-label="Gauge">
        <path d={arcBg} fill="none" stroke="#ecf0f1" strokeWidth="16" />
        <defs>
          <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#2ecc71" />
            <stop offset="100%" stopColor="#e74c3c" />
          </linearGradient>
        </defs>
        <path d={arcVal} fill="none" stroke="url(#gaugeGrad)" strokeWidth="16" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={r * 0.7} fill="#ffffff" />
        <text x={cx} y={cy - 8} fontSize="28" fontWeight="700" fill="#2c3e50" textAnchor="middle">{valuePct}%</text>
        <text x={cx} y={cy + 18} fontSize="12" fill="#7f8c8d" textAnchor="middle">OK inventory</text>
      </svg>
    </ChartWrap>
  );
}

function Analytics() {
  const { orders } = useOrders();
  const { inventory } = useInventory();

  // Orders by day (last 7 days)
  const ordersByDay = useMemo(() => {
    const map = new Map();
    const now = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(now);
      d.setDate(now.getDate() - i);
      map.set(d.toDateString(), 0);
    }
    orders.forEach(o => {
      const d = o.createdAt?.toDate ? o.createdAt.toDate() : new Date(o.createdAt);
      const key = d.toDateString();
      if (map.has(key)) map.set(key, (map.get(key) || 0) + 1);
    });
    return Array.from(map.entries());
  }, [orders]);

  // Top items by sold quantity from orders
  const itemSales = useMemo(() => {
    const counts = {};
    orders.forEach(o => {
      o.items?.forEach(it => {
        counts[it.name] = (counts[it.name] || 0) + (it.quantity || 0);
      });
    });
    const rows = Object.entries(counts).map(([name, qty]) => ({ name, qty }));
    rows.sort((a, b) => b.qty - a.qty);
    return rows.slice(0, 8);
  }, [orders]);

  // Menu distribution by category
  const menuByCategory = useMemo(() => {
    const categories = {};
    sampleMenu.forEach(m => {
      categories[m.category] = (categories[m.category] || 0) + 1;
    });
    return Object.entries(categories).map(([cat, count]) => ({ cat, count }));
  }, []);

  // Inventory low stock share
  const lowStockShare = useMemo(() => {
    const total = inventory.length || 1;
    const low = inventory.filter(i => i.quantity < (i.reorderLevel || 10)).length;
    return { low, ok: total - low, total };
  }, [inventory]);

  const maxOrders = Math.max(1, ...ordersByDay.map(([_, v]) => v));
  const maxItemQty = Math.max(1, ...itemSales.map(r => r.qty));
  const maxMenuCat = Math.max(1, ...menuByCategory.map(r => r.count));

  return (
    <Container>
      <h1>Analytics</h1>
      <Grid>
        <Card>
          <Title>Orders (Last 7 days)</Title>
          <LineChart points={ordersByDay.map(([, v]) => v)} color="#667eea" />
          <div style={{display:'grid', gridTemplateColumns:'repeat(7,1fr)', gap:6, fontSize:10, color:'#7f8c8d'}}>
            {ordersByDay.map(([label]) => (
              <span key={label} style={{textAlign:'center'}}>{label.split(' ').slice(0,2).join(' ')}</span>
            ))}
          </div>
        </Card>

        <Card>
          <Title>Top Items (by quantity)</Title>
          {itemSales.length === 0 && <p style={{color:'#7f8c8d'}}>No sales yet</p>}
          {itemSales.length > 0 && (() => {
            const top = itemSales.slice(0, 5);
            const total = Math.max(1, top.reduce((s, r) => s + r.qty, 0));
            return (
              <>
                <DonutChart data={top.map(r => ({ label: r.name, value: r.qty }))} />
                <div style={{display:'grid', gridTemplateColumns:'1fr', gap:6, fontSize:12, color:'#7f8c8d'}}>
                  {top.map((r, i) => (
                    <div key={r.name} style={{display:'flex', alignItems:'center', gap:8}}>
                      <span style={{display:'inline-block', width:10, height:10, background:['#667eea','#27ae60','#f39c12','#e74c3c','#8e44ad'][i % 5], borderRadius:2}} />
                      <span>{r.name} — {r.qty} ({Math.round((r.qty/total)*100)}%)</span>
                    </div>
                  ))}
                </div>
              </>
            );
          })()}
        </Card>

        <Card>
          <Title>Menu by Category</Title>
          <PieChart data={menuByCategory.map(r => ({ label: r.cat, value: r.count }))} />
          <div style={{display:'grid', gridTemplateColumns:'1fr', gap:6, fontSize:12, color:'#7f8c8d'}}>
            {menuByCategory.map((r, i) => {
              const percent = ((r.count / Math.max(1, menuByCategory.reduce((s, m) => s + m.count, 0))) * 100).toFixed(0);
              return (
              <div key={r.cat} style={{display:'flex', alignItems:'center', gap:8}}>
                <span style={{display:'inline-block', width:10, height:10, background:['#667eea','#27ae60','#f39c12','#e74c3c','#8e44ad'][i % 5], borderRadius:2}} />
                <span>{r.cat} — {r.count} ({percent}%)</span>
              </div>
              );
            })}
          </div>
        </Card>

        <Card>
          <Title>Inventory Health</Title>
          {(() => {
            const total = Math.max(1, lowStockShare.total);
            const okPct = Math.round((lowStockShare.ok / total) * 100);
            return <SemiGauge valuePct={okPct} />;
          })()}
          <div style={{display:'flex', gap:16, fontSize:12, color:'#7f8c8d'}}>
            <div style={{display:'flex', alignItems:'center', gap:8}}>
              <span style={{display:'inline-block', width:10, height:10, background:'#2ecc71', borderRadius:2}} />
              <span>OK — {lowStockShare.ok}</span>
            </div>
            <div style={{display:'flex', alignItems:'center', gap:8}}>
              <span style={{display:'inline-block', width:10, height:10, background:'#e74c3c', borderRadius:2}} />
              <span>Low — {lowStockShare.low}</span>
            </div>
          </div>
        </Card>
      </Grid>
    </Container>
  );
}

export default Analytics;


