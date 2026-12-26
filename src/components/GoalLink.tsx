import type { ComponentPropsWithoutRef } from 'react';
import { trackGoal, type Goal } from '../lib/analytics';

type GoalLinkProps = ComponentPropsWithoutRef<'a'> & {
  variantId: number;
  goal: Goal;
  label?: string;
};

export function GoalLink({ variantId, goal, label, onClick, ...anchor }: GoalLinkProps) {
  return (
    <a
      {...anchor}
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) trackGoal(variantId, goal, label);
      }}
    />
  );
}
