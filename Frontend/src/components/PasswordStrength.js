// Reusable password strength indicator
const PasswordStrength = ({ password }) => {
  if (!password) return null;

  const score = [
    password.length >= 6,
    /[A-Z]/.test(password),
    /[0-9]/.test(password),
    /[^A-Za-z0-9]/.test(password),
  ].filter(Boolean).length;

  const colors = ['#ef4444', '#f59e0b', '#10b981', '#6366f1'];
  const labels = ['Weak', 'Fair', 'Good', 'Strong'];

  return (
    <div style={{ marginTop: '8px' }}>
      <div style={{ display: 'flex', gap: '4px' }}>
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              height: '3px', flex: 1, borderRadius: '4px',
              background: i < score ? colors[score - 1] : 'rgba(255,255,255,0.1)',
              transition: 'all 0.3s',
            }}
          />
        ))}
      </div>
      <div style={{ fontSize: '11px', marginTop: '4px', color: colors[score - 1] }}>
        {labels[score - 1]}
      </div>
    </div>
  );
};

export default PasswordStrength;
