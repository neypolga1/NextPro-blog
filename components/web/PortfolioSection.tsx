'use client'

import React, { useState } from 'react'
import {
  Sparkles,
  Search,
  Check,
  Calendar,
  User,
  Image as ImageIcon,
  MessageSquare,
  FileText,
  TrendingUp,
  Globe,
  Sliders,
  ChevronRight,
  Plus
} from 'lucide-react'

// --- SVG Mockup Components ---

// Card 1: Blog Theme Selector
const ThemeSelectorMockup = () => (
  <svg viewBox="0 0 300 200" className="w-full h-full bg-[#0d0d12] rounded-t-xl overflow-hidden select-none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="themeGlow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#c084fc" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.1" />
      </linearGradient>
    </defs>
    {/* Grid Background */}
    <rect width="300" height="200" fill="#0d0d12" />
    <path d="M 0,40 L 300,40 M 0,80 L 300,80 M 0,120 L 300,120 M 0,160 L 300,160" stroke="#1f1f2e" strokeWidth="1" />
    <path d="M 60,0 L 60,200 M 120,0 L 120,200 M 180,0 L 180,200 M 240,0 L 240,200" stroke="#1f1f2e" strokeWidth="1" />

    {/* Header */}
    <rect x="15" y="12" width="60" height="8" rx="3" fill="#3f3f56" />
    <circle cx="280" cy="16" r="4" fill="#a78bfa" />
    <circle cx="265" cy="16" r="4" fill="#6366f1" />

    {/* Option 1: Classic */}
    <rect x="15" y="35" width="75" height="110" rx="6" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
    <rect x="23" y="45" width="59" height="30" rx="3" fill="#2a2a3f" />
    <rect x="23" y="83" width="50" height="5" rx="1" fill="#a78bfa" opacity="0.8" />
    <rect x="23" y="93" width="59" height="4" rx="1" fill="#4b5563" />
    <rect x="23" y="101" width="45" height="4" rx="1" fill="#4b5563" />

    {/* Option 2: Minimalist (Selected) */}
    <rect x="105" y="35" width="90" height="120" rx="8" fill="#1b1b2d" stroke="#c084fc" strokeWidth="2" />
    <rect x="110" y="40" width="80" height="110" rx="6" fill="url(#themeGlow)" opacity="0.15" />
    <rect x="120" y="47" width="60" height="35" rx="4" fill="#2e2e48" stroke="#a78bfa" strokeWidth="1" />
    <circle cx="150" cy="64" r="10" fill="#a78bfa" opacity="0.3" />
    <rect x="120" y="92" width="50" height="6" rx="1.5" fill="#ffffff" />
    <rect x="120" y="104" width="60" height="4" rx="1" fill="#818cf8" />
    <rect x="120" y="112" width="60" height="4" rx="1" fill="#4b5563" opacity="0.6" />
    <rect x="120" y="120" width="40" height="4" rx="1" fill="#4b5563" opacity="0.6" />
    <circle cx="178" cy="140" r="5" fill="#22c55e" />
    <path d="M176.5 140 L177.5 141 L179.5 139" stroke="white" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />

    {/* Option 3: Magazine */}
    <rect x="210" y="35" width="75" height="110" rx="6" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
    <rect x="218" y="45" width="30" height="35" rx="3" fill="#2a2a3f" />
    <rect x="252" y="45" width="25" height="15" rx="2" fill="#2a2a3f" />
    <rect x="252" y="65" width="25" height="15" rx="2" fill="#2a2a3f" />
    <rect x="218" y="90" width="59" height="5" rx="1" fill="#a78bfa" opacity="0.8" />
    <rect x="218" y="100" width="50" height="4" rx="1" fill="#4b5563" />
    <rect x="218" y="108" width="59" height="4" rx="1" fill="#4b5563" />
  </svg>
)

// Card 2: Custom Post Editor
const PostEditorMockup = () => (
  <svg viewBox="0 0 300 200" className="w-full h-full bg-[#0d0d12] rounded-t-xl overflow-hidden select-none" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#0d0d12" />

    {/* Sidebar Controls */}
    <rect x="0" y="0" width="45" height="200" fill="#14141f" />
    <line x1="45" y1="0" x2="45" y2="200" stroke="#1f1f2e" strokeWidth="1.5" />
    <circle cx="22" cy="30" r="8" fill="#c084fc" opacity="0.2" />
    <rect x="18" y="26" width="8" height="8" rx="1" fill="#c084fc" />
    <circle cx="22" cy="65" r="7" fill="#3f3f56" />
    <circle cx="22" cy="100" r="7" fill="#3f3f56" />
    <circle cx="22" cy="135" r="7" fill="#3f3f56" />

    {/* Top Editor Bar */}
    <rect x="45" y="0" width="255" height="35" fill="#11111b" />
    <line x1="45" y1="35" x2="300" y2="35" stroke="#1f1f2e" strokeWidth="1" />
    <rect x="60" y="13" width="70" height="8" rx="2" fill="#3f3f56" />
    <rect x="140" y="13" width="40" height="8" rx="2" fill="#22c55e" opacity="0.2" />
    <rect x="235" y="10" width="50" height="16" rx="4" fill="#8b5cf6" />
    <text x="245" y="21" fill="white" fontSize="7" fontWeight="bold" fontFamily="sans-serif">Publish</text>

    {/* Editing Content */}
    <rect x="65" y="55" width="180" height="15" rx="3" fill="#1f1f2e" />
    <text x="73" y="65" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="sans-serif">Structuring SEO and Vector Databases</text>

    {/* Blinking Cursor line */}
    <line x1="250" y1="56" x2="250" y2="68" stroke="#a78bfa" strokeWidth="2">
      <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite" />
    </line>

    <rect x="65" y="85" width="200" height="5" rx="1.5" fill="#818cf8" opacity="0.8" />
    <rect x="65" y="97" width="210" height="4" rx="1" fill="#3f3f56" />
    <rect x="65" y="107" width="190" height="4" rx="1" fill="#3f3f56" />
    <rect x="65" y="117" width="130" height="4" rx="1" fill="#3f3f56" />

    {/* Block selector helper */}
    <rect x="65" y="135" width="80" height="24" rx="6" fill="#1b1b2d" stroke="#c084fc" strokeWidth="1" />
    <circle cx="80" cy="147" r="7" fill="#8b5cf6" opacity="0.3" />
    <path d="M78 147 H82 M80 145 V149" stroke="#c084fc" strokeWidth="1.5" strokeLinecap="round" />
    <rect x="94" y="141" width="40" height="5" rx="1" fill="#ffffff" />
    <rect x="94" y="149" width="30" height="4" rx="1" fill="#a78bfa" opacity="0.6" />
  </svg>
)

// Card 3: SEO Analysis Dashboard
const SEODashboardMockup = () => (
  <svg viewBox="0 0 300 200" className="w-full h-full bg-[#0d0d12] rounded-t-xl overflow-hidden select-none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#c084fc" stopOpacity="0.4" />
        <stop offset="100%" stopColor="#6366f1" stopOpacity="0.0" />
      </linearGradient>
    </defs>
    <rect width="300" height="200" fill="#0d0d12" />

    {/* Grid Lines */}
    <line x1="30" y1="40" x2="280" y2="40" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="30" y1="80" x2="280" y2="80" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="30" y1="120" x2="280" y2="120" stroke="#1f1f2e" strokeWidth="1" />

    {/* Left Metric Sidebar */}
    <rect x="15" y="15" width="70" height="35" rx="6" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
    <text x="22" y="27" fill="#9ca3af" fontSize="7" fontFamily="sans-serif">ORGANIC TRAFFIC</text>
    <text x="22" y="42" fill="#ffffff" fontSize="12" fontWeight="bold" fontFamily="sans-serif">+48.2%</text>

    {/* Right Metric Sidebar */}
    <rect x="95" y="15" width="70" height="35" rx="6" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
    <text x="102" y="27" fill="#9ca3af" fontSize="7" fontFamily="sans-serif">SEARCH VALUE</text>
    <text x="102" y="42" fill="#c084fc" fontSize="12" fontWeight="bold" fontFamily="sans-serif">$24.3K</text>

    {/* Chart Area */}
    <path d="M 30,140 Q 60,110 90,125 T 150,80 T 210,65 T 280,45" fill="none" stroke="#a78bfa" strokeWidth="3" strokeLinecap="round" />
    <path d="M 30,140 Q 60,110 90,125 T 150,80 T 210,65 T 280,45 L 280,150 L 30,150 Z" fill="url(#chartGradient)" />

    {/* Tooltip dot */}
    <circle cx="210" cy="65" r="5" fill="#ffffff" stroke="#8b5cf6" strokeWidth="2.5" />

    {/* KeyWords table */}
    <rect x="15" y="158" width="270" height="34" rx="4" fill="#14141f" />
    <rect x="25" y="166" width="70" height="5" rx="1.5" fill="#a78bfa" />
    <rect x="25" y="177" width="55" height="5" rx="1.5" fill="#3f3f56" />

    <text x="180" y="172" fill="#22c55e" fontSize="7" fontWeight="bold" fontFamily="sans-serif">#1 Ranked</text>
    <text x="180" y="182" fill="#a78bfa" fontSize="7" fontWeight="bold" fontFamily="sans-serif">#3 Ranked</text>

    <rect x="240" y="167" width="35" height="4" rx="1" fill="#4b5563" />
    <rect x="240" y="178" width="25" height="4" rx="1" fill="#4b5563" />
  </svg>
)

// Card 4: Community Discussion Board
const DiscussionBoardMockup = () => (
  <svg viewBox="0 0 300 200" className="w-full h-full bg-[#0d0d12] rounded-t-xl overflow-hidden select-none" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#0d0d12" />

    {/* Title bar */}
    <rect x="15" y="12" width="100" height="8" rx="2" fill="#3f3f56" />
    <circle cx="280" cy="16" r="5" fill="#3f3f56" />

    {/* Comment 1 (Main thread) */}
    <g transform="translate(15, 32)">
      <rect width="270" height="60" rx="8" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
      {/* Avatar */}
      <circle cx="20" cy="22" r="10" fill="#c084fc" />
      <text x="17" y="25" fill="white" fontSize="9" fontWeight="bold" fontFamily="sans-serif">J</text>
      {/* Name and comment */}
      <rect x="40" y="12" width="60" height="6" rx="1.5" fill="#818cf8" />
      <rect x="40" y="24" width="210" height="4" rx="1" fill="#9ca3af" />
      <rect x="40" y="32" width="180" height="4" rx="1" fill="#9ca3af" />
      {/* Upvotes */}
      <path d="M 40,46 L 44,42 L 48,46" stroke="#c084fc" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="52" y="47" fill="#c084fc" fontSize="8" fontWeight="bold" fontFamily="sans-serif">128</text>
    </g>

    {/* Comment 2 (Indented reply) */}
    <g transform="translate(45, 100)">
      <rect width="240" height="50" rx="8" fill="#1b1b2d" stroke="#c084fc" strokeWidth="0.8" opacity="0.9" />
      {/* Thread Connection line */}
      <path d="M -15, -20 L -15, 25 L 0, 25" stroke="#3f3f56" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Avatar */}
      <circle cx="20" cy="20" r="9" fill="#818cf8" />
      <text x="17" y="23" fill="white" fontSize="8" fontWeight="bold" fontFamily="sans-serif">M</text>
      {/* Reply text */}
      <rect x="36" y="10" width="50" height="5" rx="1" fill="#a78bfa" />
      <rect x="36" y="20" width="180" height="4" rx="1" fill="#9ca3af" opacity="0.8" />
      <rect x="36" y="28" width="140" height="4" rx="1" fill="#9ca3af" opacity="0.8" />
    </g>

    {/* Reply Box Footer */}
    <rect x="15" y="160" width="270" height="28" rx="6" fill="#14141f" stroke="#1f1f2e" strokeWidth="1" />
    <text x="25" y="177" fill="#4b5563" fontSize="8" fontFamily="sans-serif">Add to the discussion...</text>
    <rect x="250" y="166" width="28" height="16" rx="4" fill="#8b5cf6" />
    <path d="M261 174 L265 174 M263 172 V176" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
)

// Card 5: Content Calendar
const ContentCalendarMockup = () => (
  <svg viewBox="0 0 300 200" className="w-full h-full bg-[#0d0d12] rounded-t-xl overflow-hidden select-none" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#0d0d12" />

    {/* Calendar Header */}
    <rect x="15" y="12" width="80" height="8" rx="2" fill="#3f3f56" />
    <g transform="translate(240, 10)">
      <rect width="45" height="14" rx="4" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
      <text x="8" y="9" fill="#9ca3af" fontSize="6" fontFamily="sans-serif">June 2026</text>
    </g>

    {/* Calendar Grid */}
    {/* Columns */}
    <line x1="15" y1="35" x2="285" y2="35" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="15" y1="75" x2="285" y2="75" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="15" y1="115" x2="285" y2="115" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="15" y1="155" x2="285" y2="155" stroke="#1f1f2e" strokeWidth="1" />

    {/* Verticals */}
    <line x1="53.5" y1="35" x2="53.5" y2="195" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="92" y1="35" x2="92" y2="195" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="130.5" y1="35" x2="130.5" y2="195" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="169" y1="35" x2="169" y2="195" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="207.5" y1="35" x2="207.5" y2="195" stroke="#1f1f2e" strokeWidth="1" />
    <line x1="246" y1="35" x2="246" y2="195" stroke="#1f1f2e" strokeWidth="1" />

    {/* Grid Day Labels */}
    <text x="20" y="47" fill="#4b5563" fontSize="6" fontFamily="sans-serif">14</text>
    <text x="58.5" y="47" fill="#4b5563" fontSize="6" fontFamily="sans-serif">15</text>
    <text x="97" y="47" fill="#4b5563" fontSize="6" fontFamily="sans-serif">16</text>
    <text x="135.5" y="47" fill="#ffffff" fontSize="6" fontWeight="bold" fontFamily="sans-serif">17</text>
    <text x="174" y="47" fill="#4b5563" fontSize="6" fontFamily="sans-serif">18</text>

    {/* Calendar Items / Cards */}
    {/* Item 1: 15th */}
    <g transform="translate(56, 54)">
      <rect width="33" height="35" rx="4" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
      <rect x="3" y="4" width="27" height="6" rx="1.5" fill="#3b82f6" opacity="0.3" />
      <rect x="3" y="14" width="27" height="3" rx="1" fill="#ffffff" />
      <rect x="3" y="20" width="20" height="3" rx="1" fill="#4b5563" />
    </g>

    {/* Item 2: 17th (Selected/Today) */}
    <g transform="translate(133, 54)">
      <rect width="33" height="42" rx="4" fill="#1b1b2d" stroke="#c084fc" strokeWidth="1.5" />
      <rect x="3" y="4" width="27" height="6" rx="1.5" fill="#a855f7" opacity="0.3" />
      <rect x="3" y="14" width="27" height="3" rx="1" fill="#ffffff" />
      <rect x="3" y="20" width="27" height="3" rx="1" fill="#c084fc" opacity="0.8" />
      <rect x="3" y="26" width="15" height="3" rx="1" fill="#4b5563" />
      <circle cx="27" cy="35" r="3" fill="#22c55e" />
    </g>

    {/* Item 3: 19th */}
    <g transform="translate(210, 94)">
      <rect width="33" height="30" rx="4" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
      <rect x="3" y="4" width="27" height="6" rx="1.5" fill="#10b981" opacity="0.3" />
      <rect x="3" y="14" width="20" height="3" rx="1" fill="#ffffff" />
      <rect x="3" y="20" width="15" height="3" rx="1" fill="#4b5563" />
    </g>
  </svg>
)

// Card 6: Author Profile Hub
const AuthorProfileMockup = () => (
  <svg viewBox="0 0 300 200" className="w-full h-full bg-[#0d0d12] rounded-t-xl overflow-hidden select-none" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#0d0d12" />

    {/* Background header banner */}
    <rect x="0" y="0" width="300" height="60" fill="#161622" />
    <path d="M0 60 Q 75 40 150 60 T 300 60 L 300 60 L 0 60 Z" fill="#0d0d12" />

    {/* Avatar (Centered) */}
    <circle cx="150" cy="60" r="28" fill="#0d0d12" />
    <circle cx="150" cy="60" r="24" fill="#c084fc" />
    <text x="141" y="66" fill="white" fontSize="18" fontWeight="bold" fontFamily="sans-serif">S</text>
    {/* Active Status Badge */}
    <circle cx="169" cy="76" r="6" fill="#0d0d12" />
    <circle cx="169" cy="76" r="4" fill="#22c55e" />

    {/* User Details */}
    <text x="150" y="103" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="bold" fontFamily="sans-serif">Sarah Jenkins</text>
    <text x="150" y="114" textAnchor="middle" fill="#818cf8" fontSize="7.5" fontFamily="sans-serif">Senior Technical Writer</text>

    {/* Stats Grid */}
    <g transform="translate(45, 128)">
      <rect width="60" height="32" rx="4" fill="#14141f" stroke="#1f1f2e" strokeWidth="1" />
      <text x="30" y="14" textAnchor="middle" fill="#9ca3af" fontSize="6.5" fontFamily="sans-serif">PUBLISHED</text>
      <text x="30" y="26" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="sans-serif">48</text>
    </g>

    <g transform="translate(120, 128)">
      <rect width="60" height="32" rx="4" fill="#1b1b2d" stroke="#c084fc" strokeWidth="0.8" />
      <text x="30" y="14" textAnchor="middle" fill="#c084fc" fontSize="6.5" fontFamily="sans-serif">READERS</text>
      <text x="30" y="26" textAnchor="middle" fill="#ffffff" fontSize="9" fontWeight="bold" fontFamily="sans-serif">12.4K</text>
    </g>

    <g transform="translate(195, 128)">
      <rect width="60" height="32" rx="4" fill="#14141f" stroke="#1f1f2e" strokeWidth="1" />
      <text x="30" y="14" textAnchor="middle" fill="#9ca3af" fontSize="6.5" fontFamily="sans-serif">INSIGHTS</text>
      <text x="30" y="26" textAnchor="middle" fill="#22c55e" fontSize="9" fontWeight="bold" fontFamily="sans-serif">96%</text>
    </g>

    {/* Small Follow button */}
    <rect x="110" y="172" width="80" height="18" rx="9" fill="#8b5cf6" />
    <text x="150" y="183" textAnchor="middle" fill="white" fontSize="7.5" fontWeight="bold" fontFamily="sans-serif">View Profile</text>
  </svg>
)

// Card 7: Media Library UI
const MediaLibraryMockup = () => (
  <svg viewBox="0 0 300 200" className="w-full h-full bg-[#0d0d12] rounded-t-xl overflow-hidden select-none" xmlns="http://www.w3.org/2000/svg">
    <rect width="300" height="200" fill="#0d0d12" />

    {/* Search and control header */}
    <rect x="15" y="15" width="130" height="18" rx="4" fill="#14141f" stroke="#1f1f2e" strokeWidth="1" />
    <path d="M22 24 L26 24 M24 22 V26" stroke="#4b5563" strokeWidth="1.5" />
    <text x="30" y="26" fill="#4b5563" fontSize="7" fontFamily="sans-serif">Search assets...</text>

    <rect x="195" y="15" width="40" height="18" rx="4" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
    <text x="215" y="26" textAnchor="middle" fill="#9ca3af" fontSize="7" fontFamily="sans-serif">Filter</text>

    <rect x="240" y="15" width="45" height="18" rx="4" fill="#8b5cf6" />
    <path d="M248 24 H254 M251 21 V27" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    <text x="257" y="26" fill="white" fontSize="7" fontWeight="bold" fontFamily="sans-serif">Add</text>

    {/* Media Grid */}
    {/* Row 1, Col 1: Graphic (Selected) */}
    <rect x="15" y="45" width="60" height="60" rx="6" fill="#1b1b2d" stroke="#c084fc" strokeWidth="1.5" />
    <defs>
      <linearGradient id="mediaGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#8b5cf6" />
        <stop offset="50%" stopColor="#ec4899" />
        <stop offset="100%" stopColor="#f43f5e" />
      </linearGradient>
    </defs>
    <rect x="21" y="51" width="48" height="36" rx="4" fill="url(#mediaGrad)" />
    <circle cx="33" cy="61" r="4" fill="#ffffff" opacity="0.8" />
    <path d="M25 80 L35 70 L48 83 M42 77 L48 72 L58 83" fill="#1b1b2d" opacity="0.6" />
    <rect x="21" y="91" width="40" height="4" rx="1" fill="#ffffff" />
    <rect x="21" y="97" width="28" height="3" rx="0.5" fill="#a78bfa" opacity="0.6" />

    {/* Row 1, Col 2: Video */}
    <rect x="85" y="45" width="60" height="60" rx="6" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
    <rect x="91" y="51" width="48" height="36" rx="4" fill="#2e2e48" />
    <polygon points="111,63 111,75 121,69" fill="#c084fc" />
    <rect x="91" y="91" width="45" height="4" rx="1" fill="#9ca3af" />
    <rect x="91" y="97" width="30" height="3" rx="0.5" fill="#4b5563" />

    {/* Row 1, Col 3: Audio file */}
    <rect x="155" y="45" width="60" height="60" rx="6" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
    <path d="M165 70 L170 60 L175 80 L180 50 L185 85 L190 65 L195 75 L200 68 L205 70" stroke="#818cf8" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <rect x="161" y="91" width="35" height="4" rx="1" fill="#9ca3af" />
    <rect x="161" y="97" width="20" height="3" rx="0.5" fill="#4b5563" />

    {/* Row 1, Col 4: PDF Document */}
    <rect x="225" y="45" width="60" height="60" rx="6" fill="#161622" stroke="#2a2a3f" strokeWidth="1" />
    <rect x="241" y="51" width="28" height="34" rx="2" fill="#ef4444" opacity="0.2" />
    <rect x="246" y="57" width="18" height="3" rx="0.5" fill="#ef4444" />
    <rect x="246" y="64" width="18" height="2" rx="0.5" fill="#3f3f56" />
    <rect x="246" y="70" width="14" height="2" rx="0.5" fill="#3f3f56" />
    <rect x="246" y="76" width="10" height="2" rx="0.5" fill="#3f3f56" />
    <rect x="231" y="91" width="48" height="4" rx="1" fill="#9ca3af" />
    <rect x="231" y="97" width="35" height="3" rx="0.5" fill="#4b5563" />

    {/* Uploading indicator overlay */}
    <rect x="15" y="120" width="270" height="65" rx="6" fill="#14141f" stroke="#1f1f2e" strokeWidth="1" />
    <text x="25" y="138" fill="#ffffff" fontSize="8" fontWeight="bold" fontFamily="sans-serif">Uploading "editorial_banner.png"</text>
    <text x="255" y="138" fill="#c084fc" fontSize="8" fontWeight="bold" fontFamily="sans-serif">82%</text>
    {/* Progress Bar */}
    <rect x="25" y="148" width="250" height="6" rx="3" fill="#1f1f2e" />
    <rect x="25" y="148" width="205" height="6" rx="3" fill="#8b5cf6" />
    <rect x="25" y="162" width="250" height="15" rx="3" fill="#1f1f2e" opacity="0.4" />
    <text x="32" y="172" fill="#4b5563" fontSize="7" fontFamily="sans-serif">Cancel Upload</text>
  </svg>
)

// --- End SVG Mockup Components ---

// Interface for Portfolio Item
interface PortfolioItem {
  id: string
  title: string
  subtitle: string
  mockup: React.ReactNode
  badge: string
  detailsLink: string
}

export default function PortfolioSection() {
  const items: PortfolioItem[] = [
    {
      id: 'theme-selector',
      title: 'Blog Theme Selector',
      subtitle: 'Dynamic layout customizer',
      mockup: <ThemeSelectorMockup />,
      badge: 'Theme Engine',
      detailsLink: '/docs/themes'
    },
    {
      id: 'post-editor',
      title: 'Custom Post Editor',
      subtitle: 'Distraction-free environment',
      mockup: <PostEditorMockup />,
      badge: 'Rich Editor',
      detailsLink: '/docs/editor'
    },
    {
      id: 'seo-analytics',
      title: 'SEO Analysis Dashboard',
      subtitle: 'Real-time search metrics',
      mockup: <SEODashboardMockup />,
      badge: 'Analytics',
      detailsLink: '/docs/seo'
    },
    {
      id: 'discussion-board',
      title: 'Community Discussions',
      subtitle: 'Threaded user comments',
      mockup: <DiscussionBoardMockup />,
      badge: 'Engagement',
      detailsLink: '/docs/comments'
    },
    {
      id: 'content-calendar',
      title: 'Content Calendar',
      subtitle: 'Editorial scheduling system',
      mockup: <ContentCalendarMockup />,
      badge: 'Planner',
      detailsLink: '/docs/calendar'
    },
    {
      id: 'author-hub',
      title: 'Author Profile Hub',
      subtitle: 'Contributor score showcase',
      mockup: <AuthorProfileMockup />,
      badge: 'Team Profiles',
      detailsLink: '/docs/contributors'
    },
    {
      id: 'media-library',
      title: 'Media Library UI',
      subtitle: 'Asset manager & uploader',
      mockup: <MediaLibraryMockup />,
      badge: 'Media',
      detailsLink: '/docs/media'
    }
  ]

  // Clone list for seamless infinite horizontal scroll
  const marqueeItems = [...items, ...items]

  return (
    <section 
      id="featured-work"
      className="relative w-full py-24 sm:py-32 overflow-hidden bg-white dark:bg-[#09090b] transition-colors duration-300 border-t border-zinc-100 dark:border-zinc-900"
      aria-label="NextPro Core Platforms Showcase"
    >
      {/* Self-contained styling for CSS Marquee */}
      <style>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee-slow {
          animation: marquee 45s linear infinite;
        }
        .animate-marquee-slow:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Decorative Background Auras (Matching NextPro Theme) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-7xl h-[600px] pointer-events-none -z-10 select-none opacity-40 dark:opacity-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.08)_0%,rgba(99,102,241,0.02)_55%,transparent_75%)] blur-[80px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 mb-16 text-center">
        {/* Section Heading Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-purple-500/20 bg-purple-500/5 dark:bg-purple-500/10 text-xs font-semibold text-purple-600 dark:text-purple-300 backdrop-blur-md mb-4">
          <Sparkles className="w-3.5 h-3.5 text-purple-500 animate-pulse" />
          <span>Interactive Feature Hub</span>
        </div>

        {/* Section Heading */}
        <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-zinc-900 dark:text-white leading-[1.15]">
          Explore the{' '}
          <span className="bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 dark:from-purple-400 dark:via-violet-300 dark:to-indigo-300 bg-clip-text text-transparent">
            NextPro Core Platforms
          </span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
          Take a look at the feature set driving the content network. Seven integrated modules engineered for high-performance publishing.
        </p>
      </div>

      {/* 1. DESKTOP LAYOUT (Infinite Horizontal Marquee Scroll) */}
      <div className="hidden lg:block relative w-full overflow-hidden py-4">
        {/* Left Side Blur Shadow */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white/80 to-transparent dark:from-[#09090b] dark:via-[#09090b]/80 dark:to-transparent z-20 pointer-events-none" />
        
        {/* Right Side Blur Shadow */}
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white/80 to-transparent dark:from-[#09090b] dark:via-[#09090b]/80 dark:to-transparent z-20 pointer-events-none" />

        {/* Scrolling Inner Container */}
        <div className="flex w-max gap-8 py-4 animate-marquee-slow">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="group relative flex flex-col w-[320px] bg-white dark:bg-zinc-900/80 border border-zinc-200/80 dark:border-zinc-800/80 rounded-2xl shadow-sm hover:shadow-2xl hover:shadow-purple-500/10 hover:border-purple-500/30 dark:hover:border-purple-500/40 hover:scale-105 transition-all duration-300 ease-out overflow-hidden"
            >
              {/* Image / Mockup Element */}
              <div className="w-full aspect-[3/2] overflow-hidden bg-zinc-950">
                {item.mockup}
              </div>

              {/* Title & Info Element */}
              <div className="p-5 flex flex-col justify-between items-center text-center relative z-10">
                <span className="text-[10px] uppercase font-bold tracking-wider text-purple-600 dark:text-purple-400 mb-1.5">
                  {item.badge}
                </span>
                <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  {item.title}
                </h3>
                <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-1">
                  {item.subtitle}
                </p>
              </div>

              {/* Neon Purple Bottom Border Highlight (Replicated & Evolved) */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 via-violet-500 to-indigo-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
            </div>
          ))}
        </div>
      </div>

      {/* 2. TABLET LAYOUT (Static 4 + 3 Row Grid) */}
      <div className="hidden md:block lg:hidden max-w-5xl mx-auto px-6">
        <div className="flex flex-col gap-8">
          {/* Row 1 (4 items) */}
          <div className="grid grid-cols-4 gap-6">
            {items.slice(0, 4).map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-purple-500/5 hover:border-purple-500/30 dark:hover:border-purple-500/40 transition-all duration-300 overflow-hidden"
              >
                <div className="w-full aspect-[3/2] overflow-hidden bg-zinc-950">
                  {item.mockup}
                </div>
                <div className="p-4 text-center">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-purple-600 dark:text-purple-400 mb-1 block">
                    {item.badge}
                  </span>
                  <h3 className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                    {item.title}
                  </h3>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500" />
              </div>
            ))}
          </div>

          {/* Row 2 (3 items, centered) */}
          <div className="grid grid-cols-3 gap-6 max-w-3xl mx-auto w-full">
            {items.slice(4, 7).map((item) => (
              <div
                key={item.id}
                className="group relative flex flex-col bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-sm hover:shadow-xl hover:shadow-purple-500/5 hover:border-purple-500/30 dark:hover:border-purple-500/40 transition-all duration-300 overflow-hidden"
              >
                <div className="w-full aspect-[3/2] overflow-hidden bg-zinc-950">
                  {item.mockup}
                </div>
                <div className="p-4 text-center">
                  <span className="text-[9px] uppercase font-bold tracking-wider text-purple-600 dark:text-purple-400 mb-1 block">
                    {item.badge}
                  </span>
                  <h3 className="text-xs font-semibold text-zinc-800 dark:text-zinc-200">
                    {item.title}
                  </h3>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500" />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. MOBILE LAYOUT (Touch-based Horizontal Scroll & Vertical list toggle) */}
      <div className="md:hidden w-full px-4">
        {/* Horizontal Swipeable Container with Scroll-Snap */}
        <div 
          className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-6 pt-2 scrollbar-none"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {items.map((item) => (
            <div
              key={item.id}
              className="snap-center shrink-0 w-[280px] bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl shadow-md overflow-hidden relative"
            >
              <div className="w-full aspect-[3/2] bg-zinc-950">
                {item.mockup}
              </div>
              <div className="p-4 text-center">
                <span className="text-[9px] uppercase font-bold tracking-wider text-purple-600 dark:text-purple-400 mb-1 block">
                  {item.badge}
                </span>
                <h3 className="text-sm font-semibold text-zinc-800 dark:text-zinc-200">
                  {item.title}
                </h3>
                <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {item.subtitle}
                </p>
              </div>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-500 via-violet-500 to-indigo-500" />
            </div>
          ))}
        </div>
        
        {/* Scroll Helper Hint */}
        <div className="flex justify-center items-center gap-1.5 text-[10px] text-zinc-400 dark:text-zinc-500 mt-2">
          <span>Swipe horizontally to explore</span>
          <div className="flex gap-0.5 animate-pulse">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50" />
            <span className="w-1.5 h-1.5 rounded-full bg-purple-500/50" />
          </div>
        </div>
      </div>
    </section>
  )
}
