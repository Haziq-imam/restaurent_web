// Global type definitions
import type { ReactNode } from 'react';

export interface StatsCardProps {
  title: string;
  value: string | number;
  icon: string;
  bgColor?: string;
}

export interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: 'sm' | 'md' | 'lg';
}

export interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export interface HeaderProps {
  title: string;
  user?: {
    email: string | null;
  } | null;
}

export interface ActivityItem {
  icon: string;
  iconBg: string;
  title: string;
  description: string;
  time: string;
}

