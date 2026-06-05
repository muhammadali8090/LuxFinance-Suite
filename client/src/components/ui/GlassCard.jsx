export default function GlassCard({ children, className = '', hover = true }) {
  return (
    <div className={`glass-card ${hover ? '' : 'hover:bg-opacity-100'} ${className}`} style={!hover ? { transform: 'none' } : {}}>
      {children}
    </div>
  );
}
