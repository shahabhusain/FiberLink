import { PlanCard } from '@/components/PlanCard';
import { plans } from '@/lib/plans';

export function PlanGrid({ detailed = false }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {plans.map((plan) => (
        <PlanCard key={plan.id} plan={plan} detailed={detailed} />
      ))}
    </div>
  );
}
