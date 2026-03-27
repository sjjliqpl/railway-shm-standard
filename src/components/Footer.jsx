export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="navbar__badge">TB/T</span>
          <span className="footer__title">10184-2021</span>
          <p className="footer__desc">铁路客站结构健康监测技术标准</p>
        </div>
        <div className="footer__sections">
          <div>
            <div className="footer__section-title">章节导航</div>
            <ul>
              {['标准概述', '基本原则', '监测内容', '技术要求', '实施运维'].map(s => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          <div>
            <div className="footer__section-title">标准信息</div>
            <ul>
              <li>标准编号：TB/T 10184-2021</li>
              <li>发布机构：国家铁路局</li>
              <li>适用范围：铁路客运站房</li>
              <li>章节总数：12 章</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="footer__bottom">
        <p>本网站内容基于 TB/T 10184-2021《铁路客站结构健康监测技术标准》整理，仅供学习参考。</p>
      </div>
    </footer>
  )
}
