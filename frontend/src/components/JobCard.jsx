import React from 'react';
import { ExternalLink, MapPin, Building2, Calendar, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

const JobCard = ({ job }) => {
  const statusColors = {
    pending: 'text-amber-400 bg-amber-400/10 border-amber-400/20',
    applied: 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20',
    failed: 'text-rose-400 bg-rose-400/10 border-rose-400/20'
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-2xl bg-slate-900/50 border border-slate-800 hover:border-blue-500/30 transition-all group relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 px-3 py-1 bg-blue-600/10 border-b border-l border-blue-500/20 rounded-bl-xl text-[10px] font-bold text-blue-400 tracking-wider">
        VIA {job.platform.toUpperCase()}
      </div>

      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{job.title}</h3>
          <div className="flex items-center gap-3 mt-1 text-slate-400">
            <span className="flex items-center gap-1"><Building2 size={16} /> {job.company}</span>
            <span className="flex items-center gap-1"><MapPin size={16} /> {job.location}</span>
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${statusColors[job.status]}`}>
          {job.status.toUpperCase()}
        </span>
      </div>

      <p className="text-slate-400 text-sm mb-6 line-clamp-2">
        {job.description}
      </p>

      <div className="flex items-center justify-between pt-4 border-t border-slate-800">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Globe size={14} />
          <span>{job.platform}</span>
        </div>
        <a 
          href={job.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium"
        >
          View Job <ExternalLink size={14} />
        </a>
      </div>
    </motion.div>
  );
};

export default JobCard;
