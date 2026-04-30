import { ArrowRight } from 'lucide-react';

const layers = [
  ['01', 'Identity', '企业身份层', '每个组织以可被检索、展示和协作的身份进入 OPC。'],
  ['02', 'Service', '生态服务层', '服务商、模型、顾问与工具被组织为可执行路径。'],
  ['03', 'Space', '虚拟空间层', '合作关系以展厅、房间、节点和档案的方式被看见。'],
  ['04', 'Delivery', '交付档案层', '过程、成果、回执与复盘沉淀为可信服务资产。'],
];

const timeline = [
  ['Archive 01', '识别', '以访谈和数据线索定位企业需求、资源位置与协作边界。'],
  ['Archive 02', '建模', '生成企业身份、服务画像和进入虚拟空间的展示结构。'],
  ['Archive 03', '匹配', '连接服务舱位、生态伙伴、模型能力和项目执行节点。'],
  ['Archive 04', '交付', '沉淀项目档案、过程证据、成果资产和持续运营建议。'],
];

export const GalleryHero = ({ progress = 0, onNavigate }) => {
  const layerProgress = Math.min(Math.max((progress - 0.35) / 0.35, 0), 1);
  const passProgress = Math.min(Math.max((progress - 0.68) / 0.32, 0), 1);

  return (
    <section
      className="opc-gallery-hero"
      style={{
        '--gallery-progress': progress,
        '--gallery-layer-progress': layerProgress,
        '--gallery-pass-progress': passProgress,
      }}
    >
      <div className="opc-gallery-stage">
        <div className="opc-gallery-hero-copy">
          <span className="opc-gallery-kicker">OPC DIGITAL GALLERY / 2026</span>
          <h1>
            进入一座
            <br />
            可协作的
            <br />
            生态展馆
          </h1>
          <p>
            OPC 将企业身份、服务网络、虚拟空间与交付档案策展为一个可进入的系统，
            让生态合作从展示、匹配到交付都拥有清晰的空间叙事。
          </p>
          <div className="opc-gallery-actions">
            <button className="opc-gallery-primary" onClick={() => onNavigate?.('contact')}>
              Enter OPC <ArrowRight aria-hidden="true" />
            </button>
            <button className="opc-gallery-secondary" onClick={() => onNavigate?.('cases')}>
              View Service Archive
            </button>
          </div>
        </div>

        <div className="opc-gallery-art" aria-label="OPC digital ecosystem exhibition artwork">
          <div className="opc-gallery-image-core" />
          <div className="opc-gallery-data-weave" />
          <div className="opc-gallery-depth-planes" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="opc-gallery-portal" />
          <div className="opc-gallery-mist-layer" />
          <div className="opc-gallery-light-slice is-a" />
          <div className="opc-gallery-light-slice is-b" />
          <div className="opc-gallery-light-slice is-c" />
          <div className="opc-gallery-grain-texture" />
          <div className="opc-gallery-frame-lines" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>
          <div className="opc-gallery-archive-labels">
            {layers.map(([id, title, cn]) => (
              <article key={title}>
                <span>{id}</span>
                <strong>{title}</strong>
                <em>{cn}</em>
              </article>
            ))}
          </div>
        </div>

        <aside className="opc-gallery-hero-meta" aria-label="exhibition metadata">
          <span>NO. OPC-EXH-0426</span>
          <span>LIGHT FIELD ACTIVE</span>
          <span>HANGZHOU / CLOUD ROOM</span>
        </aside>
      </div>
    </section>
  );
};

export const GalleryArchiveSection = () => (
  <section className="opc-gallery-section opc-gallery-archive-section">
    <div className="opc-gallery-section-head">
      <span>ECOSYSTEM AS EXHIBITION</span>
      <h2>四个生态层，像四件展品一样被打开</h2>
    </div>
    <div className="opc-gallery-archive-grid">
      {layers.map(([id, title, cn, desc]) => (
        <article key={title} className="opc-gallery-archive-card">
          <span>{id}</span>
          <strong>{title}</strong>
          <h3>{cn}</h3>
          <p>{desc}</p>
        </article>
      ))}
    </div>
  </section>
);

export const GalleryTimelineSection = ({ onNavigate }) => (
  <section className="opc-gallery-section opc-gallery-timeline-section">
    <div className="opc-gallery-section-head">
      <span>SERVICE ARCHIVE</span>
      <h2>服务流程不再是表格，而是一组可追溯档案</h2>
    </div>
    <div className="opc-gallery-timeline">
      {timeline.map(([id, title, desc]) => (
        <article key={id}>
          <span>{id}</span>
          <strong>{title}</strong>
          <p>{desc}</p>
        </article>
      ))}
    </div>
    <div className="opc-gallery-invitation">
      <span>INVITATION / OPC PRIVATE ENTRY</span>
      <h2>把你的企业放进 OPC 展馆系统</h2>
      <button className="opc-gallery-primary" onClick={() => onNavigate?.('auth')}>
        Sign in / Register <ArrowRight aria-hidden="true" />
      </button>
    </div>
  </section>
);
