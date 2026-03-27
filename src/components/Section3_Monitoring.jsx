export default function SectionMonitoring() {
  const structureConditions = [
    { type: '网架/网壳/索结构', condition: '跨度 > 60m' },
    { type: '梁式结构', condition: '跨度 > 30m' },
    { type: '悬挑钢结构', condition: '悬挑长度 > 20m' },
    { type: '承轨梁/新型承轨层', condition: '跨度 ≥ 24m' },
  ]

  const monitoringContent = [
    {
      category: '整体响应',
      icon: '🌐',
      items: ['结构变形', '结构振动'],
      color: '#3B82F6',
    },
    {
      category: '局部响应',
      icon: '🔍',
      items: ['应变监测', '裂缝监测'],
      color: '#8B5CF6',
    },
    {
      category: '荷载环境',
      icon: '🌬️',
      items: ['风速/风向', '温度场分布'],
      color: '#10B981',
    },
  ]

  const pointPrinciples = [
    { icon: '🎯', title: '重点性', desc: '聚焦关键受力构件和危险部位' },
    { icon: '📊', title: '代表性', desc: '测点能代表结构整体状态' },
    { icon: '💰', title: '经济性', desc: '合理控制测点数量与成本' },
    { icon: '🔧', title: '可操作性', desc: '测点布设须便于安装与维护' },
  ]

  return (
    <section id="monitoring" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__number">03</span>
          <h2 className="section__title">监测内容与测点布设</h2>
          <p className="section__subtitle">
            明确"测什么"和"在哪测"，聚焦对客站运营安全至关重要的关键结构
          </p>
        </div>

        <div className="monitoring__subsection">
          <h3 className="monitoring__sub-title">
            <span className="principles__section-num">3.1</span> 监测对象
            <span className="principles__ref">4.1.3 条</span>
          </h3>
          <div className="monitoring__objects">
            {[
              { icon: '🏛️', title: '站房屋盖主体结构', desc: '大跨度空间结构，承受风、雪、自重等荷载' },
              { icon: '⛱️', title: '站台雨棚屋盖主体结构', desc: '站台区域覆盖结构，承受复杂环境荷载' },
              { icon: '🚄', title: '桥建合一站房轨道层结构', desc: '直接承受列车荷载的关键受力构件' },
              { icon: '🔩', title: '关键构件和支座', desc: '承受集中荷载的节点、支座等关键部位' },
            ].map((obj, i) => (
              <div key={i} className="monitoring__object-card">
                <div className="monitoring__object-icon">{obj.icon}</div>
                <div className="monitoring__object-title">{obj.title}</div>
                <div className="monitoring__object-desc">{obj.desc}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="monitoring__subsection">
          <h3 className="monitoring__sub-title">
            <span className="principles__section-num">3.2</span> 适用条件（宜进行监测）
            <span className="principles__ref">4.2.1 / 4.3.1 条</span>
          </h3>
          <div className="monitoring__conditions">
            {structureConditions.map((item, i) => (
              <div key={i} className="monitoring__condition">
                <div className="monitoring__condition-type">{item.type}</div>
                <div className="monitoring__condition-bar">
                  <span className="monitoring__condition-arrow">►</span>
                </div>
                <div className="monitoring__condition-value">{item.condition}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="monitoring__subsection">
          <h3 className="monitoring__sub-title">
            <span className="principles__section-num">3.3</span> 监测内容与测点原则
            <span className="principles__ref">4.1.1 / 4.1.2 / 4.1.4 条</span>
          </h3>
          <div className="monitoring__content-grid">
            <div className="monitoring__content-types">
              {monitoringContent.map((m, i) => (
                <div key={i} className="monitoring__content-card" style={{ '--accent': m.color }}>
                  <div className="monitoring__content-icon">{m.icon}</div>
                  <div className="monitoring__content-category">{m.category}</div>
                  <ul className="monitoring__content-items">
                    {m.items.map(item => <li key={item}>{item}</li>)}
                  </ul>
                </div>
              ))}
            </div>
            <div className="monitoring__point-principles">
              <h4>测点选择原则</h4>
              <div className="monitoring__principles-grid">
                {pointPrinciples.map((p, i) => (
                  <div key={i} className="monitoring__principle">
                    <span className="monitoring__principle-icon">{p.icon}</span>
                    <div>
                      <div className="monitoring__principle-title">{p.title}</div>
                      <div className="monitoring__principle-desc">{p.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="monitoring__tip">
                📌 标准通过表格（表4.2.2）给出"应测"、"宜测"、"可测"的明确建议，
                覆盖不同结构类型的各项监测内容
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
