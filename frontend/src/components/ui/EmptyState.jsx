import { FileText } from 'lucide-react';

export default function EmptyState({
  icon: Icon = FileText,
  title = 'Nothing here yet',
  description = 'No content to display.',
  action,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center animate-fade-in">
      <div className="w-16 h-16 rounded-2xl bg-primary/10 border border-border-theme flex items-center justify-center mb-5">
        <Icon className="w-8 h-8 text-primary" />
      </div>
      <h3 className="text-lg font-semibold text-text-primary-theme mb-2">{title}</h3>
      <p className="text-text-secondary-theme max-w-sm mb-6">{description}</p>
      {action && action}
    </div>
  );
}
