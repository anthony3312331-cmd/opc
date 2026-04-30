import { ArrowRight, Cpu, Database, Sparkles, Waves } from 'lucide-react';
import { TOOLKITS } from '../data/platform.js';

export const ToolkitSection = ({ onNavigate }) => (
  <div className="opc-page">
    <section className="opc-sub-hero opc-reveal is-visible">
      <span className="opc-kicker">OPC SERVICE CABINS</span>
      <h1>服务舱位</h1>
      <p>保留灵活套餐，但以生态服务席位的方式呈现：算力、空间席位、项目支持和交付资源可组合升级。</p>
    </section>

    <section className="opc-service-grid opc-reveal">
      {TOOLKITS.map((kit, index) => (
        <article className={`opc-service-card ${kit.popular ? 'is-featured' : ''} ${kit.godly ? 'is-flagship' : ''}`} key={kit.id}>
          <div className="opc-service-index">{String(index + 1).padStart(2, '0')}</div>
          <h2>{kit.name}</h2>
          <p>{kit.desc}</p>
          <div className="opc-price">
            <strong>¥{kit.price}</strong>
            <span>/ month</span>
          </div>
          <div className="opc-service-meta">
            <span><Cpu aria-hidden="true" /> {kit.seedance} min</span>
            <span><Database aria-hidden="true" /> {kit.tokens}</span>
            <span><Waves aria-hidden="true" /> {kit.storage} GB</span>
            <span>{kit.version}</span>
          </div>
          <button className="opc-secondary-btn" onClick={() => onNavigate?.('contact')}>
            申请舱位 <ArrowRight aria-hidden="true" />
          </button>
        </article>
      ))}
    </section>

    <section className="opc-cta-band opc-reveal">
      <Sparkles aria-hidden="true" />
      <div>
        <span className="opc-kicker">CUSTOM ECOSYSTEM DEAL</span>
        <h2>重点企业可进入旗舰共建通道</h2>
      </div>
      <button className="opc-primary-btn" onClick={() => onNavigate?.('contact')}>预约服务顾问</button>
    </section>
  </div>
);
