
// Import React to resolve React namespace for type definitions
import React from 'react';

export interface FAQItem {
  question: string;
  answer: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}
