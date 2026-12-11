import React from 'react';
import type { SubjectId } from '../types/lab';

export const DojoLogoMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    {/* Hand-brushed ensō circle with natural calligraphic taper */}
    <path
      d="M44.5 11.8C53.6 16.9 58 27.6 54.8 37.8C51.6 48 41.4 54.4 30.7 53.3C20 52.2 11.7 43.3 11.1 32.5C10.5 21.7 17.8 12.1 28.4 10C32.2 9.2 36 9.5 39.4 10.6"
      stroke="#ff5138"
      strokeWidth="4.4"
      strokeLinecap="round"
    />
    {/* Code chevrons </> */}
    <path
      d="M25.5 24.5L18.5 32L25.5 39.5"
      stroke="#f5f0e5"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M38.5 24.5L45.5 32L38.5 39.5"
      stroke="#f5f0e5"
      strokeWidth="3.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M34.2 22.2L29.8 41.8"
      stroke="#ff5138"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
  </svg>
);

export const SubjectLineIcon: React.FC<{ subjectId: SubjectId; className?: string }> = ({
  subjectId,
  className = 'w-7 h-7',
}) => {
  switch (subjectId) {
    case 'c':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <rect x="4" y="4" width="24" height="24" rx="3" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.45" />
          <path
            d="M20.5 11.8C19.3 10.4 17.6 9.6 15.6 9.6C11.9 9.6 9.2 12.4 9.2 16C9.2 19.6 11.9 22.4 15.6 22.4C17.6 22.4 19.4 21.5 20.6 20.1"
            stroke="#f5f0e5"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="M22.5 16H25.5" stroke="#ff5138" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'python':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 10.5C11 8.6 12.6 7 14.5 7H18.5C20.4 7 22 8.6 22 10.5V14.5C22 15.6 21.1 16.5 20 16.5H12C9.8 16.5 8 18.3 8 20.5V21.5C8 23.4 9.6 25 11.5 25H16"
            stroke="#f5f0e5"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M21 21.5C21 23.4 19.4 25 17.5 25H13.5"
            stroke="#ff5138"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
          <path
            d="M15.5 11H15.6M16.5 21H16.6"
            stroke="#ff5138"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path
            d="M22 16.5H24V21.5C24 23.4 22.4 25 20.5 25"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'dsa':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <circle cx="16" cy="7.5" r="3" stroke="#ff5138" strokeWidth="1.8" />
          <circle cx="8.5" cy="22.5" r="3" stroke="#f5f0e5" strokeWidth="1.8" />
          <circle cx="23.5" cy="22.5" r="3" stroke="#f5f0e5" strokeWidth="1.8" />
          <path
            d="M14.5 10.2L10 19.6M17.5 10.2L22 19.6M11.7 22.5H20.3"
            stroke="currentColor"
            strokeOpacity="0.6"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'dbms':
      return (
        <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
          <ellipse cx="16" cy="8.5" rx="9" ry="3.5" stroke="#ff5138" strokeWidth="1.8" />
          <path
            d="M7 8.5V16C7 17.9 11 19.5 16 19.5C21 19.5 25 17.9 25 16V8.5"
            stroke="#f5f0e5"
            strokeWidth="1.75"
          />
          <path
            d="M7 16V23.5C7 25.4 11 27 16 27C21 27 25 25.4 25 23.5V16"
            stroke="currentColor"
            strokeOpacity="0.65"
            strokeWidth="1.75"
          />
        </svg>
      );
  }
};
