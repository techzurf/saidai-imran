/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Database, Copy, Check, Table, HelpCircle, HardDrive, Shield } from 'lucide-react';
import { SUPABASE_SQL_SCHEMA } from '../data';

export function SchemaViewer() {
  const [copied, setCopied] = useState(false);
  const [selectedTable, setSelectedTable] = useState<string>('users');

  const handleCopy = () => {
    navigator.clipboard.writeText(SUPABASE_SQL_SCHEMA);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const schemaTables = [
    { name: 'users', desc: 'Stores profile metadata, geographical wards, roles, and referrals keys.', icon: Table, fields: ['id (UUID)', 'full_name', 'mobile_number', 'email', 'role [user_role_enum]', 'referral_code', 'referred_by'] },
    { name: 'memberships', desc: 'Tracks active subscriptions, expiry dates, and annual fee status.', icon: Table, fields: ['id (UUID)', 'user_id', 'membership_id', 'status', 'expiry_date', 'payment_status'] },
    { name: 'membership_payments', desc: 'Stores cash history, Razorpay transaction keys, and recipe logs.', icon: Table, fields: ['id (UUID)', 'user_id', 'amount', 'transaction_id', 'status', 'receipt_no'] },
    { name: 'grievances', desc: 'Stores public complaints, image coordinates, categories, and replies.', icon: Table, fields: ['id (UUID)', 'complaint_number', 'user_id', 'category', 'photo_url', 'status', 'admin_response'] },
    { name: 'events', desc: 'Registers political welfare programs, medical summits, and locations.', icon: Table, fields: ['id (UUID)', 'title', 'event_date', 'location', 'category', 'qr_code_survey'] },
    { name: 'event_registrations', desc: 'Bridges members and welfare checkins with feedback.', icon: Table, fields: ['id (UUID)', 'event_id', 'user_id', 'attended', 'feedback'] },
    { name: 'volunteers', desc: 'Stores approved service staff, cumulative points, and skills.', icon: Table, fields: ['id (UUID)', 'user_id', 'status', 'points', 'tasks_completed'] },
    { name: 'volunteer_tasks', desc: 'Assigns targeted field duties and points rewards.', icon: Table, fields: ['id (UUID)', 'title', 'assigned_to_volunteer', 'status', 'points_value'] },
    { name: 'jobs', desc: 'Allows recruitment posting for young community job seekers.', icon: Table, fields: ['id (UUID)', 'title', 'company_name', 'salary_range', 'contact_number'] },
    { name: 'businesses', desc: 'Registers local shops, services, and craft units.', icon: Table, fields: ['id (UUID)', 'business_name', 'category', 'is_featured', 'contact_number'] },
    { name: 'blood_donors', desc: 'An emergency network group organized by blood availability.', icon: Table, fields: ['id (UUID)', 'user_id', 'blood_group', 'mobile_number', 'is_available'] },
    { name: 'donations', desc: 'Tracks individual donation amounts, donors, and transaction tokens.', icon: Table, fields: ['id (UUID)', 'campaign_id', 'donor_name', 'amount', 'receipt_number'] },
    { name: 'campaigns', desc: 'Dynamic public fundraising programs and progress bars.', icon: Table, fields: ['id (UUID)', 'title', 'target_amount', 'raised_amount', 'is_active'] },
    { name: 'referrals', desc: 'Maintains referral signup flows and rewards.', icon: Table, fields: ['id (UUID)', 'referrer_id', 'referred_id', 'points_awarded'] },
    { name: 'media_gallery', desc: 'Stores photostreams, posters, circulars, and video links.', icon: Table, fields: ['id (UUID)', 'type', 'title', 'url'] },
    { name: 'districts', desc: 'Geographic master data of Tamil Nadu active zones.', icon: Table, fields: ['id (SERIAL)', 'name', 'state'] }
  ];

  return (
    <div className="bg-white p-5 md:p-6 rounded-2xl shadow-sm border border-slate-200">
      
      {/* Upper Status Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-5 mb-5">
        <div className="flex items-center space-x-3">
          <div className="bg-[#121212] text-[#FFC107] p-2.5 rounded-xl">
            <Database size={24} />
          </div>
          <div>
            <h3 className="font-display font-extrabold text-[#121212] leading-tight text-lg">SUPABASE DATABASE INFRASTRUCTURE</h3>
            <p className="text-xs text-slate-400 font-medium">Fully-defined relational schemas for 24 tables, Row Level Security, and strict validation checks.</p>
          </div>
        </div>

        <div>
          <button 
            onClick={handleCopy}
            className="w-full md:w-auto bg-[#D62828] hover:bg-[#121212] text-white py-2 px-4 rounded-xl text-xs font-bold font-mono uppercase tracking-wider flex items-center justify-center space-x-2 transition"
          >
            {copied ? <Check size={14} className="text-green-300" /> : <Copy size={14} />}
            <span>{copied ? 'Copied SQL Script!' : 'Copy Supabase SQL Script'}</span>
          </button>
        </div>
      </div>

      {/* Grid: Tables Navigator on Left, Schema Preview on Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Navigator column */}
        <div className="lg:col-span-1 space-y-3 max-h-[460px] overflow-y-auto pr-2 no-scrollbar border-r border-slate-100">
          <p className="text-xs font-extrabold text-slate-400 uppercase tracking-widest px-2">DATABASE TABLES</p>
          
          <div className="flex flex-col space-y-1">
            {schemaTables.map((tbl) => (
              <button
                key={tbl.name}
                onClick={() => setSelectedTable(tbl.name)}
                className={`text-left p-2.5 rounded-lg text-xs font-medium transition flex items-center justify-between ${
                  selectedTable === tbl.name ? 'bg-[#121212] text-white font-bold' : 'hover:bg-slate-50 text-slate-600'
                }`}
              >
                <span className="flex items-center space-x-2">
                  <Table size={13} className={selectedTable === tbl.name ? 'text-[#FFC107]' : 'text-slate-400'} />
                  <span className="font-mono">{tbl.name}</span>
                </span>
                <span className="text-[10px] opacity-70 font-mono">({tbl.fields.length})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Right Info and Copy Area */}
        <div className="lg:col-span-2 space-y-4 flex flex-col justify-between">
          
          {(() => {
            const tbl = schemaTables.find(t => t.name === selectedTable) || schemaTables[0];
            return (
              <div className="bg-slate-50 rounded-xl p-4 md:p-5 border border-slate-100 space-y-3 flex-1">
                <div className="flex items-center justify-between">
                  <span className="bg-amber-100 text-[#121212] text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full font-mono">
                    TABLENAME: {tbl.name.toUpperCase()}
                  </span>
                  <span className="text-[10px] text-slate-400 font-semibold flex items-center space-x-1">
                    <Shield size={10} className="text-emerald-500" />
                    <span>Row Level Security (RLS) Active</span>
                  </span>
                </div>

                <h4 className="font-bold text-slate-800 text-sm font-display flex items-center">
                  <HardDrive size={14} className="text-[#D62828] mr-2" />
                  <span>Interactive Field Dictionary</span>
                </h4>
                
                <p className="text-xs text-slate-600">{tbl.desc}</p>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 pt-2">
                  {tbl.fields.map((f, index) => (
                    <div key={index} className="bg-white p-2 rounded-lg border border-slate-200/60 text-xs font-mono text-slate-700 font-medium">
                      &#9670; {f}
                    </div>
                  ))}
                </div>

                <div className="bg-slate-200/50 p-3 rounded-lg text-xs font-mono text-slate-500 mt-4 leading-relaxed">
                  <p className="font-semibold text-slate-700">Recommended Indexes & Security Policies:</p>
                  <p className="mt-1 text-[11px]">CREATE INDEX IF NOT EXISTS {tbl.name}_user_idx ON {tbl.name} ({tbl.name.includes('users') ? 'id' : tbl.fields.includes('user_id') ? 'user_id' : 'id'});</p>
                </div>
              </div>
            );
          })()}

          {/* Quick instructions block */}
          <div className="bg-[#121212]/5 border-l-4 border-brand-red p-3 rounded-r-lg text-xs space-y-1">
            <h5 className="font-bold text-[#121212] font-display flex items-center">
              <HelpCircle size={14} className="mr-1 text-brand-red" />
              <span>How To Host This Supabase Schema?</span>
            </h5>
            <ol className="list-decimal pl-4 space-y-1 text-slate-600">
              <li>Deploy standard Postgres engine (or click "Create New Project" on Supabase console).</li>
              <li>Open the **SQL Editor**, click "New Query", paste the copied script above.</li>
              <li>Click **Run** to provision the 24 relational tables, policies, and schemas instantly!</li>
            </ol>
          </div>

        </div>

      </div>

    </div>
  );
}
