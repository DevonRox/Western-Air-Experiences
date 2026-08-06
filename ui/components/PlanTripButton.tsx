"use client";

import { useTripContext } from "../context/TripContext";

type PlanTripButtonProps = {
  className?: string;
  children?: React.ReactNode;
};

export default function PlanTripButton({
  className = "",
  children = "Plan my trip",
}: PlanTripButtonProps) {
  const { open } = useTripContext();

  return (
    <button type="button" onClick={open} className={className}>
      {children}
    </button>
  );
}
