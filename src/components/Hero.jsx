export default function Hero() {
  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <section className="hero">
      <div className="hero__bg-pattern" />
      <div className="hero__content">
        <div className="hero__tag">铁路行业技术标准</div>
        <h1 className="hero__title">
          铁路客站结构健康监测<br />技术标准
        </h1>
        <p className="hero__standard-id">TB/T 10184-2021</p>
        <p className="hero__desc">
          国家铁路局制定的行业技术标准，全面覆盖铁路客站结构健康监测系统的
          <strong>设计、施工与运维管理</strong>全生命周期，
          为大型、复杂铁路客站的运营安全提供技术依据。
        </p>
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-value">12</span>
            <span className="hero__stat-label">章节</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">4</span>
            <span className="hero__stat-label">核心模块</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">3</span>
            <span className="hero__stat-label">预警等级</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-value">5</span>
            <span className="hero__stat-label">疲劳损伤等级</span>
          </div>
        </div>
        <div className="hero__actions">
          <button className="btn btn--primary" onClick={() => scrollTo('overview')}>
            了解详情
          </button>
          <button className="btn btn--outline" onClick={() => scrollTo('technical')}>
            技术指标
          </button>
        </div>
      </div>
      <div className="hero__visual">
        <div className="hero__diagram">
          <div className="hero__diagram-center">
            <div className="hero__diagram-icon">🏗️</div>
            <div className="hero__diagram-label">结构健康监测系统</div>
          </div>
          {[
            { icon: '📡', label: '传感器模块', pos: 'top' },
            { icon: '📶', label: '采集传输', pos: 'right' },
            { icon: '🗄️', label: '数据管理', pos: 'bottom' },
            { icon: '🔔', label: '报警评估', pos: 'left' },
          ].map(({ icon, label, pos }) => (
            <div key={pos} className={`hero__diagram-node hero__diagram-node--${pos}`}>
              <span>{icon}</span>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
