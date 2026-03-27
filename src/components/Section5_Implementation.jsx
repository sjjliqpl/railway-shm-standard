export default function SectionImplementation() {
  const installDetails = [
    { key: '加速度传感器安装', value: '与被测构件刚性连接，接地阻抗 < 1 Ω', ref: '9.2.4 条' },
    { key: '室外缆线防护', value: '采取保护管等措施，颜色应与环境协调', ref: '9.4.2 条' },
    { key: '防护要求', value: '防雷、防水、抗干扰', ref: '9章' },
  ]

  const acceptanceItems = [
    { module: '传感器模块', checks: ['量程与精度验证', '安装稳定性检查', '信号质量测试'] },
    { module: '数据采集传输模块', checks: ['采集精度验证', '同步精度测试', '断点续传验证'] },
    { module: '数据管理分析模块', checks: ['数据库完整性', '查询效率', '分析功能验证'] },
    { module: '报警评估模块', checks: ['预警触发准确性', '通知及时性', '评估结果合理性'] },
  ]

  return (
    <section id="implementation" className="section section--alt">
      <div className="container">
        <div className="section__header">
          <span className="section__number">05</span>
          <h2 className="section__title">实施、验收与运维</h2>
          <p className="section__subtitle">
            对设备安装防护、系统集成调试、验收流程及日常维护制度作出细致规定
          </p>
        </div>

        <div className="impl__grid">
          <div className="impl__card">
            <div className="impl__card-header">
              <span className="impl__card-num">5.1</span>
              <h3>设备安装与防护</h3>
            </div>
            <table className="impl__table">
              <thead>
                <tr><th>项目</th><th>要求</th><th>条款</th></tr>
              </thead>
              <tbody>
                {installDetails.map((item, i) => (
                  <tr key={i}>
                    <td>{item.key}</td>
                    <td>{item.value}</td>
                    <td><code>{item.ref}</code></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="impl__card">
            <div className="impl__card-header">
              <span className="impl__card-num">5.2</span>
              <h3>系统集成与调试</h3>
            </div>
            <ul className="impl__list">
              <li>软硬件集成后必须进行<strong>联合调试</strong>，确保整体性能最优</li>
              <li>用户界面能清晰显示<strong>测点、数据、报警信息</strong></li>
              <li>支持参数<strong>在线设置</strong>，无需停机操作</li>
            </ul>
            <div className="impl__ref">引用自 10.4.4 条</div>
          </div>

          <div className="impl__card impl__card--full">
            <div className="impl__card-header">
              <span className="impl__card-num">5.3</span>
              <h3>系统验收</h3>
            </div>
            <div className="impl__acceptance">
              <div className="impl__acceptance-modules">
                {acceptanceItems.map((item, i) => (
                  <div key={i} className="impl__acceptance-module">
                    <div className="impl__acceptance-title">
                      <span className="impl__acceptance-num">{i + 1}</span>
                      {item.module}
                    </div>
                    <ul>
                      {item.checks.map(c => <li key={c}>✓ {c}</li>)}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="impl__acceptance-key">
                <div className="impl__acceptance-highlight">
                  <div className="impl__acceptance-highlight-icon">⏱️</div>
                  <div>
                    <div className="impl__acceptance-highlight-title">最终竣工验收条件</div>
                    <div>系统需稳定运行 <strong>3 个月</strong>，经验证合格后方可进行最终竣工验收</div>
                    <div className="impl__ref">引用自 11.1.5 条</div>
                  </div>
                </div>
                <div className="impl__acceptance-highlight">
                  <div className="impl__acceptance-highlight-icon">📉</div>
                  <div>
                    <div className="impl__acceptance-highlight-title">数据质量指标</div>
                    <div>自动采集数据每日缺失率 <strong>≤ 0.5%</strong></div>
                    <div className="impl__ref">引用自 11.3.5 条</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="impl__card impl__card--full">
            <div className="impl__card-header">
              <span className="impl__card-num">5.4</span>
              <h3>系统维护</h3>
            </div>
            <p>必须建立监测系统维护制度（引用自 12.1.3 条），维护工作分为以下四类：</p>
            <div className="impl__maintenance">
              {[
                { icon: '👀', title: '日常巡查', desc: '定期检查设备状态、线缆连接、传感器工作情况' },
                { icon: '🔧', title: '定期保养', desc: '按计划清洁、校准、检测各类设备，确保精度' },
                { icon: '🚨', title: '故障处理', desc: '软硬件故障应及时响应处理，记录故障原因与处置' },
                { icon: '⚡', title: '应急维护', desc: '极端天气或突发事件后需启动评估与应急维护' },
              ].map((m, i) => (
                <div key={i} className="impl__maintenance-card">
                  <div className="impl__maintenance-icon">{m.icon}</div>
                  <div className="impl__maintenance-title">{m.title}</div>
                  <div className="impl__maintenance-desc">{m.desc}</div>
                </div>
              ))}
            </div>
            <div className="impl__maintenance-note">
              专业设备维护需在<strong>厂家指导下</strong>进行，并保留完整的维护记录
              <span className="impl__ref" style={{marginLeft: '8px'}}>引用自 12.2.6 / 12.2.8 条</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
