import React from 'react';
 
const StatusTab = ({ statusTabs, activeTab, setActiveTab, setSort, setSearchTerm }) => {
  const getTabStyles = (label, isActive) => {
    const baseStyles = 'relative px-4 py-1.5 font-medium text-xs transition-colors duration-200';
 
    if (isActive) {
      switch (label) {
        case 'Under Review':
          return `${baseStyles} bg-yellow-600 text-white rounded-xl`;
        case 'On Hold':
          return `${baseStyles} bg-amber-600 text-white rounded-xl`;
        case 'Rejected':
          return `${baseStyles} bg-red-600 text-white rounded-xl`;
        case 'Accepted':
          return `${baseStyles} bg-green-600 text-white rounded-xl`;
        case 'In Progress':
          return `${baseStyles} bg-blue-600 text-white rounded-xl`;
        case 'Completed':
          return `${baseStyles} bg-emerald-600 text-white rounded-xl`;
        case 'All':
          return `${baseStyles} bg-gray-600 text-white rounded-xl`;
        default:
          return `${baseStyles} bg-blue-500 text-white rounded-xl`;
      }
    } else {
      return `${baseStyles} bg-white shadow-sm text-black hover:bg-gray-200 rounded-xl`;
    }
  };
 
  const getBadgeStyles = (label, isActive) => {
    if (isActive) {
      switch (label) {
        case 'Under Review': return 'bg-yellow-600 text-white';
        case 'On Hold': return 'bg-amber-600 text-white';
        case 'Rejected': return 'bg-red-600 text-white';
        case 'Accepted': return 'bg-green-600 text-white';
        case 'In Progress': return 'bg-blue-600 text-white';
        case 'Completed': return 'bg-emerald-600 text-white';
        case 'All': return 'bg-gray-600 text-white';
        default: return 'bg-blue-600 text-white';
      }
    } else {
      switch (label) {
        case 'Under Review': return 'bg-yellow-100 text-yellow-700';
        case 'On Hold': return 'bg-amber-100 text-amber-700';
        case 'Rejected': return 'bg-red-100 text-red-700';
        case 'Accepted': return 'bg-green-100 text-green-700';
        case 'In Progress': return 'bg-blue-100 text-blue-700';
        case 'Completed': return 'bg-emerald-200 text-emerald-700';
        default: return 'bg-neutral-200 text-neutral-700';
      }
    }
  };
 
  return (
    <div className="flex bg-gray-50 rounded-2xl p-1.5 gap-3  overflow-visible border-2 border-gray-200">
      {statusTabs.map((tab) => {
        const isActive = activeTab === tab.key || tab.label === 'All Teams';
        return (
          <button
            key={tab.key}
            onClick={() => {
              setActiveTab(tab.key);
              setSort({ col: null, asc: true });
              setSearchTerm("");
            }}
            className={`${getTabStyles(tab.label, isActive)} flex-1 text-center relative`}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={`absolute -top-2 -right-2 text-[11px] font-semibold px-1.5 rounded-full min-w-[20px] text-center ${getBadgeStyles(tab.label, isActive)}`}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};
 
export default StatusTab;