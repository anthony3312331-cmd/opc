import { ArrowRight } from 'lucide-react';

const cases = [
  ['01', 'Industrial Agent Hall', '智能制造企业化身与质检服务空间', 'identity / model / delivery'],
  ['02', 'City Service Room', '城市服务问答、工单与数据协同', 'governance / service / archive'],
  ['03', 'Content Export Studio', '品牌内容生成、审核与跨境分发', 'creative / growth / assets'],
  ['04', 'Research Commons', '高校知识库、论文助手与实验流程', 'knowledge / tutor / workflow'],
];

export const HubSection = ({ onNavigate }) => (
  <div className="opc-page">
    <section className="opc-sub-hero opc-reveal is-visible">
      <span className="opc-kicker">SELECTED OPC CASES</span>
      <h1>生态案例</h1>
      <p>每个案例都是一组可复用的服务组件：身份、空间、任务、交付和档案。</p>
    </section>

    <section className="opc-case-list opc-reveal">
      {cases.map(([num, title, desc, meta]) => (
        <article key={title} className="opc-case-row">
          <span>{num}</span>
          <h2>{title}</h2>
          <p>{desc}</p>
          <em>{meta}</em>
          <button className="opc-icon-btn" onClick={() => onNavigate?.('space')} aria-label={`查看 ${title}`}>
            <ArrowRight aria-hidden="true" />
          </button>
        </article>
      ))}
    </section>
  </div>
);
