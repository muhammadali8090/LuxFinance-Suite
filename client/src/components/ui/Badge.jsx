const statusStyles = {
  Posted: 'bg-[#00C896]/15 text-[#00C896]',
  Draft: 'bg-[#FFB347]/15 text-[#FFB347]',
  Void: 'bg-[#FF4D6D]/15 text-[#FF4D6D]',
  Approved: 'bg-[#00C896]/15 text-[#00C896]',
  Pending: 'bg-[#FFB347]/15 text-[#FFB347]',
  'Pending Review': 'bg-[#3B82F6]/15 text-[#3B82F6]',
  Rejected: 'bg-[#FF4D6D]/15 text-[#FF4D6D]',
  'In Stock': 'bg-[#00C896]/15 text-[#00C896]',
  'Low Stock': 'bg-[#FFB347]/15 text-[#FFB347]',
  'Out of Stock': 'bg-[#FF4D6D]/15 text-[#FF4D6D]',
  Inbound: 'bg-[#00C896]/15 text-[#00C896]',
  Outbound: 'bg-[#FF4D6D]/15 text-[#FF4D6D]',
  Adjustment: 'bg-[#3B82F6]/15 text-[#3B82F6]',
  Return: 'bg-[#6C63FF]/15 text-[#6C63FF]',
  Healthy: 'bg-[#00C896]/15 text-[#00C896]',
  Monitor: 'bg-[#FFB347]/15 text-[#FFB347]',
  Critical: 'bg-[#FF4D6D]/15 text-[#FF4D6D]',
  'On Track': 'bg-[#00C896]/15 text-[#00C896]',
  'Under Budget': 'bg-[#6C63FF]/15 text-[#6C63FF]',
  'Near Limit': 'bg-[#FF4D6D]/15 text-[#FF4D6D]',
  Overdue: 'bg-[#FF4D6D]/15 text-[#FF4D6D]',
};

export default function Badge({ status, className = '' }) {
  const style = statusStyles[status] || 'bg-gray-500/15 text-gray-400';
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${style} ${className}`}>
      {status}
    </span>
  );
}
