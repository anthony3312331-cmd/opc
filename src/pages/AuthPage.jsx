import { useState } from 'react';
import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

const initialForm = {
  account: '',
  password: '',
  company: '',
  code: '',
};

export const AuthPage = ({ onNavigate }) => {
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  const update = event => {
    const { name, value } = event.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const submit = async event => {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      const response = await fetch(`/api/auth/${mode === 'login' ? 'login' : 'register'}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, mode }),
      });

      if (!response.ok) throw new Error(`auth_${response.status}`);
      setStatus('success');
      setMessage(mode === 'login' ? '登录请求已提交，等待后端接入真实会话。' : '注册资料已送达，OPC 团队将完成账号开通。');
    } catch {
      setStatus('error');
      setMessage('当前为预留接口演示状态，后端接入后将返回真实认证结果。');
    }
  };

  return (
    <div className="opc-page opc-auth-page">
      <section className="opc-auth-shell opc-reveal is-visible">
        <aside className="opc-auth-copy">
          <span className="opc-kicker">SECURE OPC ACCESS</span>
          <h1>进入生态服务控制台</h1>
          <p>统一管理企业身份、虚拟空间席位、服务舱位和项目协作记录。</p>
          <div className="opc-auth-proof">
            <ShieldCheck aria-hidden="true" />
            <span>Reserved API contract · enterprise-ready sign in</span>
          </div>
        </aside>

        <form className="opc-auth-card" onSubmit={submit}>
          <div className="opc-auth-tabs" role="tablist" aria-label="登录注册切换">
            <button type="button" className={mode === 'login' ? 'is-active' : ''} onClick={() => setMode('login')}>登录</button>
            <button type="button" className={mode === 'register' ? 'is-active' : ''} onClick={() => setMode('register')}>注册</button>
          </div>

          {mode === 'register' && (
            <label>
              企业名称
              <input name="company" value={form.company} onChange={update} required placeholder="OPC Labs" />
            </label>
          )}
          <label>
            邮箱或手机号
            <input name="account" value={form.account} onChange={update} required placeholder="name@company.com" />
          </label>
          <label>
            密码
            <input name="password" type="password" value={form.password} onChange={update} required minLength={6} placeholder="至少 6 位" />
          </label>
          {mode === 'register' && (
            <label>
              邀请码 / 验证码
              <input name="code" value={form.code} onChange={update} placeholder="可选" />
            </label>
          )}

          {message && (
            <p className={`opc-form-message ${status === 'success' ? 'is-success' : 'is-error'}`} role="status">
              {status === 'success' && <CheckCircle2 aria-hidden="true" />}
              {message}
            </p>
          )}

          <button className="opc-primary-btn" type="submit" disabled={status === 'loading'}>
            {status === 'loading' ? '处理中...' : mode === 'login' ? '登录 OPC' : '创建账号'}
            <ArrowRight aria-hidden="true" />
          </button>
          <button className="opc-text-btn" type="button" onClick={() => onNavigate?.('contact')}>申请企业接入</button>
        </form>
      </section>
    </div>
  );
};
