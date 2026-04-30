import { useState } from 'react';
import { ArrowRight, Compass, Layers3, MessageCircle, Wand2 } from 'lucide-react';
import { OPCSpaceCanvas, SPACE_NODES } from '../components/OPCSpaceCanvas.jsx';

const nodeContent = {
  identity: {
    title: '企业身份层',
    desc: '为企业建立可进入空间的身份档案，包含能力标签、项目状态和协作偏好。',
    tags: ['Avatar', 'Profile', 'Access'],
  },
  service: {
    title: '服务编排层',
    desc: '把工具、顾问、模型和算力舱位编排成可执行的服务路径。',
    tags: ['Workflow', 'Toolkit', 'SLA'],
  },
  capital: {
    title: '资源连接层',
    desc: '连接产业伙伴、渠道、资本和区域资源，让需求可以被快速匹配。',
    tags: ['Partner', 'Capital', 'Market'],
  },
  delivery: {
    title: '交付档案层',
    desc: '沉淀任务、过程、成果和复盘，形成可信的企业服务资产。',
    tags: ['Archive', 'Proof', 'Growth'],
  },
};

const avatars = [
  ['OPC-01', '制造智能体', '质检、设备预测、工艺优化'],
  ['OPC-02', '内容增长体', '多模态内容、品牌叙事、出海分发'],
  ['OPC-03', '研究导师体', '知识库、论文助手、实验流程'],
];

export const ArkSpaceSection = ({ onNavigate }) => {
  const [activeNode, setActiveNode] = useState(SPACE_NODES[0]);
  const detail = nodeContent[activeNode.id] || nodeContent.identity;

  return (
    <div className="opc-page opc-space-page">
      <section className="opc-sub-hero opc-reveal is-visible">
        <span className="opc-kicker">OPC VIRTUAL SPACE</span>
        <h1>虚拟空间</h1>
        <p>真实 Three.js 空间场景，用于承载企业化身、服务节点、协作房间和生态资源。</p>
      </section>

      <section className="opc-space-shell opc-reveal is-visible">
        <div className="opc-space-canvas" aria-label="OPC 3D 虚拟空间">
          <OPCSpaceCanvas activeId={activeNode.id} onSelect={setActiveNode} />
        </div>

        <aside className="opc-space-panel">
          <span className="opc-kicker">ACTIVE LAYER</span>
          <h2>{detail.title}</h2>
          <p>{detail.desc}</p>
          <div className="opc-tag-row">
            {detail.tags.map(tag => <em key={tag}>{tag}</em>)}
          </div>
          <div className="opc-node-list">
            {SPACE_NODES.map(node => (
              <button key={node.id} className={activeNode.id === node.id ? 'is-active' : ''} onClick={() => setActiveNode(node)}>
                <span style={{ background: node.color }} />
                {node.label}
              </button>
            ))}
          </div>
        </aside>
      </section>

      <section className="opc-section opc-reveal">
        <div className="opc-section-head">
          <span className="opc-kicker">ENTERPRISE AVATARS</span>
          <h2>企业化身进入同一协作空间</h2>
        </div>
        <div className="opc-avatar-grid">
          {avatars.map(([id, title, desc]) => (
            <article className="opc-panel" key={id}>
              <Compass aria-hidden="true" />
              <span>{id}</span>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="opc-cta-band opc-reveal">
        <Layers3 aria-hidden="true" />
        <div>
          <span className="opc-kicker">SPACE ONBOARDING</span>
          <h2>生成企业身份并进入服务空间</h2>
        </div>
        <button className="opc-primary-btn" onClick={() => onNavigate?.('contact')}>
          申请空间席位 <ArrowRight aria-hidden="true" />
        </button>
      </section>
    </div>
  );
};
