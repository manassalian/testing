import React from 'react';

export type StageId = 0 | 1 | 2 | 3 | 4 | 5;

export interface StageConfig {
    id: StageId;
    name: string;
    component: React.FC<any>;
}

// We'll populate this in InvestigationView to avoid circular dependencies
// or define components separately if needed.
