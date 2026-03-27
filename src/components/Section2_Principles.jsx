export default function SectionPrinciples() {
  const modules = [
    { icon: '📡', name: '传感器模块', desc: '感知结构状态', color: '#3B82F6' },
    { icon: '📶', name: '数据采集与传输模块', desc: '采集并传输数据', color: '#8B5CF6' },
    { icon: '🗄️', name: '数据管理与分析模块', desc: '存储分析处理', color: '#10B981' },
    { icon: '🔔', name: '报警与评估模块', desc: '预警决策输出', color: '#F59E0B' },
  ]

  return (
    <section id="principles" className="section">
      <div className="container">
        <div className="section__header">
          <span className="section__number">02</span>
          <h2 className="section__title">系统建设基本原则</h2>
          <p className="section__subtitle">
            "基本规定"章节明确了系统构建必须遵循的顶层设计原则，是确保监测系统有效、可靠、可持续的基石
          </p>
        </div>

        <div className="principles__section">
          <h3 className="principles__section-title">
            <span className="principles__section-num">2.1</span> 系统构成
            <span className="principles__ref">3.0.1 条</span>
          </h3>
          <p className="principles__section-desc">
            一个完整的结构健康监测系统必须包含以下四大模块，各模块应协调统一，
            构成从"感知"到"诊断"再到"决策"的完整技术链条：
          </p>
          <div className="principles__modules">
            {modules.map((m, i) => (
              <div key={i} className="principles__module" style={{ '--accent': m.color }}>
                <div className="principles__module-icon">{m.icon}</div>
                <div className="principles__module-name">{m.name}</div>
                <div className="principles__module-desc">{m.desc}</div>
                {i < modules.length - 1 && (
                  <div className="principles__module-arrow">→</div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="principles__grid">
          <div className="principles__card">
            <h3>
              <span className="principles__section-num">2.2</span> 技术选型
              <span className="principles__ref">3.0.2 / 3.0.3 条</span>
            </h3>
            <div className="principles__row">
              <div className="principles__col">
                <div className="principles__col-title">🔩 硬件要求</div>
                <ul>
                  <li>选用技术成熟的产品</li>
                  <li>满足<strong>稳定性</strong>要求</li>
                  <li>满足<strong>可维护性</strong>要求</li>
                  <li>满足<strong>耐久性</strong>要求</li>
                </ul>
              </div>
              <div className="principles__col">
                <div className="principles__col-title">💻 软件要求</div>
                <ul>
                  <li>与硬件相匹配</li>
                  <li><strong>兼容性</strong>：集成多厂家设备</li>
                  <li><strong>可扩展性</strong>：对接养护管理系统</li>
                  <li><strong>易维护性</strong>：便于升级维护</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="principles__card">
            <h3>
              <span className="principles__section-num">2.3</span> 方案设计
              <span className="principles__ref">3.0.4 条</span>
            </h3>
            <p>监测系统设计方案应根据<strong>客站主体结构特点</strong>确定，杜绝"一刀切"模式，内容需涵盖：</p>
            <div className="principles__tags">
              {['监测内容与测点布设', '系统架构', '设备选型', '数据流程', '安全预警评估'].map(t => (
                <span key={t} className="principles__tag">{t}</span>
              ))}
            </div>
          </div>

          <div className="principles__card principles__card--full">
            <h3>
              <span className="principles__section-num">2.4</span> 全生命周期保障
              <span className="principles__ref">3.0.5 ~ 3.0.8 条</span>
            </h3>
            <div className="principles__lifecycle-items">
              {[
                { icon: '🏗️', title: '施工保护', desc: '施工不损伤原结构防护（3.0.5条）' },
                { icon: '🛡️', title: '硬件防护', desc: '硬件设施需有效防护（3.0.6条）' },
                { icon: '🔑', title: '维护可行', desc: '安装需考虑后期维护可行性（3.0.7条）' },
                { icon: '🔒', title: '安全防护', desc: '设置安全措施防止非法侵入（3.0.8条）' },
              ].map((item, i) => (
                <div key={i} className="principles__lifecycle-item">
                  <span className="principles__lifecycle-icon">{item.icon}</span>
                  <div>
                    <div className="principles__lifecycle-title">{item.title}</div>
                    <div className="principles__lifecycle-desc">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
