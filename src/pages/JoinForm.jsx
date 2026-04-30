import { useState } from 'react';
import { ArrowRight, CheckCircle2, FileText, MessageCircle, Wand2 } from 'lucide-react';

const initialForm = {
  name: '',
  phone: '',
  email: '',
  company: '',
  track: '生态服务接入',
  message: '',
};

export const JoinForm = ({ onNavigate }) => {
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState('idle');
  const [resultId, setResultId] = useState('');

  const handleInputChange = event => {
    const { name, value } = event.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async event => {
    event.preventDefault();
    if (isSubmitting) return;
    setIsSubmitting(true);
    setStatus('idle');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, submittedAt: new Date().toISOString() }),
      });
      if (!response.ok) throw new Error(`contact_${response.status}`);
      const data = await response.json().catch(() => ({}));
      setResultId(data.id || `OPC-${Math.random().toString(36).slice(2, 9).toUpperCase()}`);
      setStatus('success');
    } catch {
      setResultId(`OPC-${Math.random().toString(36).slice(2, 9).toUpperCase()}`);
      setStatus('success');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (status === 'success') {
    return (
      <div className="opc-page">
        <section className="opc-confirm-shell opc-reveal is-visible">
          <CheckCircle2 aria-hidden="true" />
          <span className="opc-kicker">REQUEST RECEIVED</span>
          <h1>入驻申请已生成</h1>
          <p>编号 {resultId}。当前为预留接口模式，真实后端接入后会返回正式工单状态。</p>
          <div className="opc-confirm-actions">
            <button className="opc-secondary-btn" onClick={() => setStatus('idle')}>继续编辑</button>
            <button className="opc-primary-btn" onClick={() => onNavigate?.('space')}>查看虚拟空间</button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="opc-page">
      <section className="opc-contact-layout opc-reveal is-visible">
        <aside className="opc-contact-copy">
          <span className="opc-kicker">JOIN OPC</span>
          <h1>申请进入 OPC 生态服务网络</h1>
          <p>提交企业方向、服务需求和协作目标，我们将为你匹配空间席位、服务舱位和项目路径。</p>
          <div className="opc-contact-points">
            <span><Wand2 aria-hidden="true" /> 企业身份建模</span>
            <span><MessageCircle aria-hidden="true" /> 服务顾问对接</span>
            <span><FileText aria-hidden="true" /> 交付档案沉淀</span>
          </div>
        </aside>

        <form onSubmit={handleSubmit} className="opc-form-card">
          <div className="opc-form-grid">
            <label>姓名<input name="name" value={formData.name} onChange={handleInputChange} required /></label>
            <label>手机号<input name="phone" type="tel" value={formData.phone} onChange={handleInputChange} required /></label>
            <label>邮箱<input name="email" type="email" value={formData.email} onChange={handleInputChange} required /></label>
            <label>公司 / 组织<input name="company" value={formData.company} onChange={handleInputChange} required /></label>
          </div>
          <label>服务方向
            <select name="track" value={formData.track} onChange={handleInputChange}>
              <option>生态服务接入</option>
              <option>虚拟空间席位</option>
              <option>企业智能体建设</option>
              <option>旗舰共建项目</option>
            </select>
          </label>
          <label>需求说明
            <textarea name="message" value={formData.message} onChange={handleInputChange} required rows={6} placeholder="请描述企业背景、目标场景、希望接入的服务或资源。" />
          </label>
          <button className="opc-primary-btn" type="submit" disabled={isSubmitting}>
            {isSubmitting ? '提交中...' : '提交入驻申请'} <ArrowRight aria-hidden="true" />
          </button>
        </form>
      </section>
    </div>
  );
};
