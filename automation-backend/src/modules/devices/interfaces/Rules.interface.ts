export interface Rule {
  status: boolean;
  condition: 'gt' | 'gte' | 'lt' | 'lte' | 'eq';
  value: number | string | boolean;
  topic: string;
  onTrue: 'on' | 'off';
  onFalse: 'on' | 'off';
}
