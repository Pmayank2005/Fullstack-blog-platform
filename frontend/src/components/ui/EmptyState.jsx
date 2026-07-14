import { FileText } from 'lucide-react';

export default function EmptyState({
  icon: Icon = FileText,
  title = 'Nothing here yet',
  description = 'No content to display.',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center mb-5"
        style={{ background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.15)' }}>
        <Icon className="w-8 h-8 text-[#3B82F6]" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary-theme mb-2">{title}</h3>
      <p className="text-text-secondary-theme max-w-sm mb-6">{description}</p>
      {action && action}
    </div>
  );
}
