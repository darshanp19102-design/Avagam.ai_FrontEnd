
import React from 'react';
import { Evaluation, UseCase } from './types';

export const COLORS = {
  primary: '#9d69a3',
  primaryHover: '#8a5b8f',
  secondary: '#69d3c2',
  accent: '#a855f7',
  bgLight: '#f8f7ff',
  textMain: '#1e293b',
  textMuted: '#64748b',
};

export const MOCK_EVALUATIONS: Evaluation[] = [
  { id: '1', name: 'Invoice processing automation', createdOn: '07-01-2026, 05:47 PM', automationScore: 92, feasibilityScore: 86, fitmentType: 'RPA', llmType: 'Not Applicable', status: 'Completed' },
  { id: '2', name: 'Vendor onboarding validation', createdOn: '07-01-2026, 02:52 PM', automationScore: null, feasibilityScore: null, fitmentType: '-', llmType: '-', status: 'Draft' },
  { id: '3', name: 'Customer query resolution', createdOn: '06-01-2026, 04:12 PM', automationScore: 85, feasibilityScore: 76, fitmentType: 'Agentic AI', llmType: 'Large LLM', status: 'Completed' },
  { id: '4', name: 'Contract review & analysis', createdOn: '06-01-2026, 01:27 PM', automationScore: 92, feasibilityScore: 80, fitmentType: 'Augment AI', llmType: 'Small LLM', status: 'Completed' },
  { id: '5', name: 'HR resume screening', createdOn: '06-01-2026, 11:51 AM', automationScore: null, feasibilityScore: null, fitmentType: '-', llmType: '-', status: 'Draft' },
  { id: '6', name: 'Supply chain optimization', createdOn: '05-01-2026, 04:22 PM', automationScore: 71, feasibilityScore: 65, fitmentType: 'Transformation', llmType: 'Large LLM', status: 'Completed' },
  { id: '7', name: 'Report Generation', createdOn: '05-01-2026, 01:19 PM', automationScore: 82, feasibilityScore: 80, fitmentType: 'RPA', llmType: '-', status: 'Completed' },
  { id: '8', name: 'Procurement Workflow', createdOn: '04-01-2026, 10:42 AM', automationScore: 76, feasibilityScore: 70, fitmentType: 'RPA', llmType: '-', status: 'Completed' },
  { id: '9', name: 'Email Classification', createdOn: '04-01-2026, 10:42 AM', automationScore: 88, feasibilityScore: 82, fitmentType: 'Agentic AI', llmType: 'Small LLM', status: 'Completed' },
  { id: '10', name: 'Document Analysis', createdOn: '02-01-2026, 11:02 AM', automationScore: 71, feasibilityScore: 68, fitmentType: 'Augment AI', llmType: 'Large LLM', status: 'Completed' },
];

export const MOCK_USE_CASES: UseCase[] = [
  {
    id: 'u1',
    title: 'Automated Document Processing for Compliance',
    domain: 'Finance',
    rating: 9,
    details: 'Agentic AI can automate the processing of regulatory documents, ensuring compliance with financial regulations. This involves scanning, extracting, and validating data from various financial documents, integrating with compliance management systems, and flagging discrepancies for review. The AI can learn from past compliance issues to improve accuracy over time.'
  },
  { id: 'u2', title: 'Intelligent Customer Support Chatbots', domain: 'Customer Service', rating: 8, details: 'Deploying LLM-based support agents to handle L1/L2 tickets automatically.' },
  { id: 'u3', title: 'Fraud Detection and Prevention', domain: 'Finance', rating: 9, details: 'Real-time transaction monitoring using machine learning models.' },
  { id: 'u4', title: 'Automated Risk Assessment', domain: 'Finance', rating: 8, details: 'Evaluating creditworthiness through alternative data sources.' },
  { id: 'u5', title: 'Personalized Marketing Campaigns', domain: 'Marketing', rating: 7, details: 'Dynamic content generation based on user behavior analysis.' },
  { id: 'u6', title: 'Automated Loan Processing', domain: 'Finance', rating: 8, details: 'Streamlining the workflow from application to approval.' },
  { id: 'u7', title: 'Intelligent Inventory Management', domain: 'Supply Chain', rating: 7, details: 'Predictive analytics for optimal stock levels and warehouse operations.' },
];

export const TREND_DATA = [
  { name: '6 Dec - 15 Dec', completed: 30, score: 75 },
  { name: '16 Dec - 25 Dec', completed: 45, score: 85 },
  { name: '26 Dec - 4 Jan', completed: 40, score: 82 },
];

export const TECH_DISTRIBUTION = [
  { name: 'RPA', useCases: 35, color: '#9d69a3' },
  { name: 'Agentic AI', useCases: 28, color: '#8a5b8f' },
  { name: 'Augment AI', useCases: 20, color: '#b197c3' },
  { name: 'Process Transformation', useCases: 12, color: '#69d3c2' },
  { name: 'Data Governance', useCases: 25, color: '#7bc9c4' },
];
