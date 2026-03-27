export default function SectionTechnical() {
  const sensorSpecs = [
    { sensor: '风速仪', specs: ['量程 > 百年一遇风速值', '精度 ≤ 0.1 m/s'], ref: '5.2.1 条' },
    { sensor: '振动传感器（大跨度）', specs: ['量程 ≥ ±2g', '频响范围：0.2 ~ 1500 Hz'], ref: '5.3.1 条' },
    { sensor: '应变传感器', specs: ['量程 ≥ ±1500 µε', '精度 ≤ ±0.1% F.S.'], ref: '5.3.3 条' },
    { sensor: '加速度传感器（安装）', specs: ['与构件刚性连接', '接地阻抗 < 1 Ω'], ref: '9.2.4 条' },
  ]

  const alertLevels = [
    { level: '黄色预警', desc: '阈值通常按设计值设定，提示关注', color: '#F59E0B', icon: '🟡' },
    { level: '橙色预警', desc: '介于黄色与红色之间，需加强监测', color: '#F97316', icon: '🟠' },
    { level: '红色预警', desc: '按结构出现轻微损伤确定，需立即响应', color: '#EF4444', icon: '🔴' },
  ]

  const fatigueGrades = [
    { grade: '完好', range: 'D ≤ 0.05', color: '#10B981', bg: '#D1FAE5' },
    { grade: '良好', range: '0.05 < D ≤ 0.25', color: '#3B82F6', bg: '#DBEAFE' },
    { grade: '中等', range: '0.25 < D ≤ 0.50', color: '#F59E0B', bg: '#FEF3C7' },
    { grade: '较差', range: '0.50 < D ≤ 0.80', color: '#F97316', bg: '#FFEDD5' },
    { grade: '危险', range: 'D > 0.80', color: '#EF4444', bg: '#FEE2E2' },
  ]

  return (
    <section id="technical" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__number">04</span>
          <h2 className="section__title">关键技术要求指标</h2>
          <p className="section__subtitle">
            标准对传感器选型、数据采集传输、数据管理分析以及预警评估提出了具体量化指标
          </p>
        </div>

        <div className="technical__block">
          <h3 className="technical__block-title">
            <span className="principles__section-num">4.1</span> 传感器与数据采集传输
          </h3>
          <div className="technical__sensors">
            {sensorSpecs.map((s, i) => (
              <div key={i} className="technical__sensor-card">
                <div className="technical__sensor-name">{s.sensor}</div>
                <ul className="technical__sensor-specs">
                  {s.specs.map(spec => <li key={spec}><code>{spec}</code></li>)}
                </ul>
                <div className="technical__sensor-ref">{s.ref}</div>
              </div>
            ))}
          </div>

          <div className="technical__data-flow">
            {[
              { icon: '🔌', title: '采集方式', items: ['集中式采集', '分布式采集'], ref: '11.3.1 条' },
              { icon: '⏱️', title: '同步精度', items: ['动态同步采集', '各传感器同步精度 < 0.1 ms'], ref: '11.3.1 条' },
              { icon: '📡', title: '传输方式', items: ['优先有线（工业以太网/光纤）', '经验证可用无线'], ref: '6.3.2 条' },
              { icon: '🔄', title: '可靠性要求', items: ['实时可靠不间断传输', '支持断点续传'], ref: '6.3.2 条' },
            ].map((item, i) => (
              <div key={i} className="technical__data-card">
                <div className="technical__data-icon">{item.icon}</div>
                <div className="technical__data-title">{item.title}</div>
                <ul className="technical__data-items">
                  {item.items.map(d => <li key={d}>{d}</li>)}
                </ul>
                <div className="technical__sensor-ref">{item.ref}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="technical__block">
          <h3 className="technical__block-title">
            <span className="principles__section-num">4.2</span> 数据管理与分析
          </h3>
          <div className="technical__data-mgmt">
            <div className="technical__storage">
              <h4>📦 数据存储要求</h4>
              <div className="technical__storage-items">
                <div className="technical__storage-item">
                  <div className="technical__storage-type">动态数据</div>
                  <div className="technical__storage-req">本地硬盘存储 ≥ 3个月</div>
                  <div className="technical__sensor-ref">7.2.2 条</div>
                </div>
                <div className="technical__storage-item">
                  <div className="technical__storage-type">静态数据</div>
                  <div className="technical__storage-req">全生命周期保存</div>
                  <div className="technical__sensor-ref">7.2.2 条</div>
                </div>
              </div>
            </div>
            <div className="technical__analysis">
              <h4>📈 数据分析内容</h4>
              <div className="technical__analysis-tags">
                {['风荷载统计分析（风速/风向谱）', '温度荷载分析', '结构变形分析', '应力统计', '荷载-响应相关性分析'].map(t => (
                  <span key={t} className="technical__analysis-tag">{t}</span>
                ))}
              </div>
              <div className="technical__sensor-ref">7.4.4 / 7.4.5 条</div>
            </div>
          </div>
        </div>

        <div className="technical__block">
          <h3 className="technical__block-title">
            <span className="principles__section-num">4.3</span> 预警与评估
          </h3>
          <div className="technical__alert-grid">
            <div>
              <h4>三级安全预警机制</h4>
              <div className="technical__alert-levels">
                {alertLevels.map((a, i) => (
                  <div key={i} className="technical__alert-item" style={{ '--alert-color': a.color }}>
                    <span className="technical__alert-icon">{a.icon}</span>
                    <div>
                      <div className="technical__alert-level">{a.level}</div>
                      <div className="technical__alert-desc">{a.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="technical__tip">
                系统应能实现<strong>自动、实时预警</strong>，并及时通知相关人员
                <br /><small>引用自 8.2.1 / 8.2.3 条</small>
              </div>
            </div>
            <div>
              <h4>钢结构疲劳损伤分级（雨流法 + Miner 准则）</h4>
              <div className="technical__fatigue-table">
                <div className="technical__fatigue-header">
                  <span>状态等级</span>
                  <span>疲劳累积损伤指数 D</span>
                </div>
                {fatigueGrades.map((g, i) => (
                  <div key={i} className="technical__fatigue-row" style={{ '--fg-color': g.color, '--fg-bg': g.bg }}>
                    <span className="technical__fatigue-grade">{g.grade}</span>
                    <span className="technical__fatigue-range">{g.range}</span>
                  </div>
                ))}
              </div>
              <div className="technical__tip"><small>引用自 表 8.3.3</small></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
