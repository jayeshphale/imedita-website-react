import React from 'react';
import { BatchSchedule } from './BatchSchedule';

export function BatchesSection({ onOpenDemo }) {
  return (
    <BatchSchedule
      variant="homepage"
      sectionId="batches"
      onOpenDemo={onOpenDemo}
    />
  );
}

export { BatchesSection as UpcomingBatchesSection };
export default BatchesSection;
