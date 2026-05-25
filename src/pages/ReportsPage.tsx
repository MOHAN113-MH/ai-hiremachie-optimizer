import React from 'react';
import {
  FileText,
  Download,
  Eye,
  Share2,
  Search,
  ChevronRight,
  User,
  Zap
} from 'lucide-react';

export default function ReportsPage() {
  const reports = [
    { id: '1', project: 'Westside Heights', client: 'Green Homes Co.', date: 'Oct 24, 2023', size: '2.4 MB', status: 'Sent' },
    { id: '2', project: 'Rivera Industrial', client: 'Logistics Hub LLC', date: 'Oct 22, 2023', size: '5.1 MB', status: 'Draft' },
    { id: '3', project: 'Greenwood Estate', client: 'Smith Family', date: 'Oct 15, 2023', size: '1.8 MB', status: 'Approved' },
    { id: '4', project: 'Sunset Apartments', client: 'Skyline Prop.', date: 'Oct 12, 2023', size: '3.2 MB', status: 'Sent' },
  ];

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-12">
          <h1 className="text-3xl font-bold tracking-tight">Proposals & Reports</h1>
          <p className="text-gray-500 mt-1">Review and manage generated client proposals</p>
        </header>

        <div className="bg-zinc-900/50 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-xl">
           <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div className="relative w-80">
                 <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                 <input
                  type="text"
                  placeholder="Find a report..."
                  className="w-full bg-black/40 border border-white/10 rounded-lg py-2 pl-9 pr-4 text-sm focus:outline-none focus:border-blue-500 transition-colors"
                 />
              </div>
              <div className="flex gap-2">
                 <button className="px-4 py-2 text-sm font-bold bg-white text-black rounded-lg hover:bg-gray-200 transition-colors">
                    New Template
                 </button>
              </div>
           </div>

           <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                 <thead>
                    <tr className="border-b border-white/5 text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                       <th className="px-6 py-4">Project / Proposal</th>
                       <th className="px-6 py-4">Client</th>
                       <th className="px-6 py-4">Date</th>
                       <th className="px-6 py-4">Size</th>
                       <th className="px-6 py-4 text-right">Actions</th>
                    </tr>
                 </thead>
                 <tbody className="divide-y divide-white/5">
                    {reports.map((report) => (
                      <tr key={report.id} className="group hover:bg-white/[0.02] transition-colors">
                        <td className="px-6 py-5">
                           <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-blue-500/10 rounded flex items-center justify-center">
                                 <FileText className="w-5 h-5 text-blue-500" />
                              </div>
                              <div>
                                 <p className="text-sm font-bold group-hover:text-blue-400 transition-colors">{report.project}</p>
                                 <p className="text-[10px] text-gray-600">ID: PROP-00{report.id}</p>
                              </div>
                           </div>
                        </td>
                        <td className="px-6 py-5">
                           <div className="flex items-center gap-2 text-sm text-gray-400">
                              <User className="w-3.5 h-3.5" />
                              {report.client}
                           </div>
                        </td>
                        <td className="px-6 py-5 text-sm text-gray-400">{report.date}</td>
                        <td className="px-6 py-5 text-xs text-gray-600">{report.size}</td>
                        <td className="px-6 py-5">
                           <div className="flex items-center justify-end gap-3">
                              <button className="p-2 text-gray-500 hover:text-white transition-colors"><Eye className="w-4 h-4" /></button>
                              <button className="p-2 text-gray-500 hover:text-white transition-colors"><Download className="w-4 h-4" /></button>
                              <button className="p-2 text-gray-500 hover:text-white transition-colors"><Share2 className="w-4 h-4" /></button>
                           </div>
                        </td>
                      </tr>
                    ))}
                 </tbody>
              </table>
           </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
           <div className="bg-gradient-to-br from-blue-600/10 to-indigo-600/10 border border-blue-500/10 p-6 rounded-2xl flex items-center justify-between">
              <div>
                 <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">Conversion Rate</p>
                 <p className="text-3xl font-black italic">68%</p>
              </div>
              <div className="w-12 h-12 bg-blue-500/20 rounded-full flex items-center justify-center">
                 <Zap className="w-6 h-6 text-blue-400 fill-current" />
              </div>
           </div>
           <div className="bg-zinc-900/50 border border-white/10 p-6 rounded-2xl flex items-center justify-between">
              <div>
                 <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1">Total Generated</p>
                 <p className="text-3xl font-black italic">142</p>
              </div>
              <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-gray-500">
                 <FileText className="w-6 h-6" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
