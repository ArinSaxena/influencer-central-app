import { ReactNode } from 'react';

export interface CircularProgressProps {
  size?: number;
  strokeWidth?: number;
  progressPercent: number;
  bgColor?: string;
  progressColor?: string;
  children?: ReactNode;
} 