export default function SectionOverview() {
  return (
    <section id="overview" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__number">01</span>
          <h2 className="section__title">标准定位与目标</h2>
          <p className="section__subtitle">
            本标准由国家铁路局制定，是适应铁路客站大型化、复杂化发展趋势的行业技术标准
          </p>
        </div>

        <div className="overview__grid">
          <div className="overview__card overview__card--primary">
            <div className="overview__card-icon">🎯</div>
            <h3>制定目的</h3>
            <p>
              统一铁路客站结构健康监测技术要求，提高监测系统的
              <strong>设计、施工和运用管理水平</strong>，保障铁路客站运营安全。
            </p>
            <div className="overview__ref">引用自 1.0.1 条</div>
          </div>

          <div className="overview__card">
            <div className="overview__card-icon">📋</div>
            <h3>覆盖范围</h3>
            <p>
              标准内容全面覆盖监测系统的<strong>全生命周期</strong>：
              从设计原则、监测对象、硬件选型、软件功能，
              到安装验收、运维管理，共计 12 章。
            </p>
            <div className="overview__ref">引用自 1.0.4 条</div>
          </div>

          <div className="overview__card">
            <div className="overview__card-icon">⚙️</div>
            <h3>设计原则</h3>
            <ul className="overview__list">
              <li>稳定可靠</li>
              <li>经济合理</li>
              <li>维护便利</li>
            </ul>
            <div className="overview__ref">引用自 1.0.5 条</div>
          </div>

          <div className="overview__card">
            <div className="overview__card-icon">🔗</div>
            <h3>技术体系</h3>
            <p>
              形成一套<strong>目标明确、有针对性和实用性</strong>的技术体系，
              为高铁站房这种特殊结构的监测提供技术依据，可在相关项目中参考执行。
            </p>
            <div className="overview__ref">引用自 1.0.4 条</div>
          </div>
        </div>

        <div className="overview__lifecycle">
          <h3 className="overview__lifecycle-title">系统全生命周期覆盖</h3>
          <div className="overview__lifecycle-steps">
            {[
              { icon: '📐', label: '设计', desc: '原则与方案' },
              { icon: '🎛️', label: '选型', desc: '硬件与软件' },
              { icon: '🔧', label: '安装', desc: '施工与调试' },
              { icon: '✅', label: '验收', desc: '测试与认证' },
              { icon: '📊', label: '运营', desc: '监测与评估' },
              { icon: '🛠️', label: '维护', desc: '保养与更新' },
            ].map((step, i) => (
              <div key={i} className="overview__step">
                <div className="overview__step-icon">{step.icon}</div>
                <div className="overview__step-label">{step.label}</div>
                <div className="overview__step-desc">{step.desc}</div>
                {i < 5 && <div className="overview__step-arrow">→</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
