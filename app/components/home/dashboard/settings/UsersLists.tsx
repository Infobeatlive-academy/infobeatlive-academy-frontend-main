'use client';
import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ChevronDown, ChevronUp, Mail,
CheckCircle2, XCircle, CreditCard, GraduationCap, 
Activity, RefreshCw, User } from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';
import { userManagementApi, UserItem } from '@/app/utils/account/userManagement';

export default function UserManagementPage() {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const [users, setUsers] = useState<UserItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  
  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [debouncedSearch, setDebouncedSearch] = useState<string>('');
  const [selectedPlanFilter, setSelectedPlanFilter] = useState<string>('all');
  
  // Pagination & Expansion State
  const [nextCursor, setNextCursor] = useState<string | null>(null);
  const [expandedUserId, setExpandedUserId] = useState<string | null>(null);
  const [loadingMore, setLoadingMore] = useState<boolean>(false);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
    }, 400);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Fetch users function
  const fetchUsers = useCallback(async (cursorToUse?: string, isLoadMore = false) => {
    try {
      if (isLoadMore) {
        setLoadingMore(true);
      } else {
        setLoading(true);
      }
      setError(null);

      const response = await userManagementApi.getAllUsers({
        searchQuery: debouncedSearch || undefined,
        cursor: cursorToUse || undefined,
        limit: 100,
      });

      if (response.success) {
        if (isLoadMore) {
          setUsers(prev => [...prev, ...response.allUsers]);
        } else {
          setUsers(response.allUsers);
        }
        setNextCursor(response.nextCursor);
      }
    } catch (err: any) {
      setError(err.message || 'Failed to fetch users');
      if (!isLoadMore) setUsers([]);
    } finally {
      setLoading(false);
      setLoadingMore(false);
    }
  }, [debouncedSearch]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  // Filter users locally by plan if needed (or rely on backend searchQuery)
  const filteredUsers = users.filter(user => {
    if (selectedPlanFilter === 'all') return true;
    return user.planType?.toLowerCase() === selectedPlanFilter.toLowerCase();
  });

  const toggleExpand = (id: string) => {
    setExpandedUserId(prev => (prev === id ? null : id));
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${
      isDark ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b 
          pb-6 border-slate-200 dark:border-slate-800">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">User Management</h1>
            <p className={`text-sm mt-1 ${isDark ? 'text-slate-400' : 'text-slate-600'}`}>
              Monitor and manage registered user accounts, subscription tiers, and platform activity.
            </p>
          </div>
          <button
            onClick={() => fetchUsers()}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all 
              shadow-sm ${
              isDark 
                ? 'bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-200' 
                : 'bg-white hover:bg-slate-100 border border-slate-300 text-slate-700'
            }`}
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>

        {/* Search & Filter Toolbar */}
        <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
          <div className="relative w-full sm:w-96">
            <Search className={`absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 
              ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
            <input
              type="text"
              placeholder="Search by name, email, plan..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none transition-all border ${
                isDark 
                  ? 'bg-slate-900 border-slate-700 text-slate-100 focus:border-indigo-500' 
                  : 'bg-white border-slate-300 text-slate-900 focus:border-indigo-600 shadow-sm'
              }`}
            />
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
            <Filter className={`w-4 h-4 ${isDark ? 'text-slate-500' : 'text-slate-400'}`} />
            {['all', 'basic', 'plus', 'pro'].map((plan) => (
              <button
                key={plan}
                onClick={() => setSelectedPlanFilter(plan)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all whitespace-nowrap ${
                  selectedPlanFilter === plan
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/20'
                    : isDark 
                      ? 'bg-slate-900 text-slate-400 hover:bg-slate-800 border border-slate-700' 
                      : 'bg-white text-slate-600 hover:bg-slate-100 border border-slate-300'
                }`}
              >
                {plan}
              </button>
            ))}
          </div>
        </div>

        {/* Error Banner */}
        {error && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center gap-3">
            <XCircle className="w-5 h-5 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Users List / Cards Container */}
        <div className="space-y-3">
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div key={n} className={`h-20 rounded-2xl animate-pulse ${isDark ? 'bg-slate-900' : 'bg-slate-200'}`} />
              ))}
            </div>
          ) : filteredUsers.length === 0 ? (
            <div className={`text-center py-16 rounded-2xl border border-dashed ${
              isDark ? 'border-slate-800 text-slate-500' : 'border-slate-200 text-slate-400'
            }`}>
              <User className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p className="text-base font-medium">No users found</p>
              <p className="text-xs mt-1">Try adjusting your search or filter parameters.</p>
            </div>
          ) : (
            filteredUsers.map((user) => {
              const isExpanded = expandedUserId === user.id;
              return (
                <motion.div
                  key={user.id}
                  layout
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isDark 
                      ? 'bg-slate-900/60 border-slate-700 hover:border-slate-700' 
                      : 'bg-white border-slate-300 hover:border-slate-300 shadow-sm'
                  }`}
                >
                  {/* Primary Row / Card Header */}
                  <div 
                    onClick={() => toggleExpand(user.id)}
                    className=" p-4 md:p-5 flex flex-col sm:flex-row sm:items-center 
                    justify-between gap-4 cursor-pointer select-none"
                  >
                    <div className="flex items-center gap-4">
                      <div className="relative">
                        {user.profileImage ? (
                          <img 
                            src={user.profileImage} 
                            alt={user.fullName || 'User'} 
                            className="w-12 h-12 rounded-full object-cover ring-2 ring-indigo-500/20"
                          />
                        ) : (
                          <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-base ${
                            isDark ? 'bg-slate-800 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
                          }`}>
                            {user.fullName ? user.fullName.charAt(0).toUpperCase() : 'U'}
                          </div>
                        )}
                        <span className={`absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 ${
                          user.isActive !== false ? 'bg-emerald-500' : 'bg-rose-500'
                        } ${isDark ? 'border-slate-900' : 'border-white'}`} />
                      </div>

                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-base">{user.fullName || 'Unnamed User'}</h3>
                          {user.isAdmin && (
                            <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-indigo-500/10 
                            text-indigo-400 border border-indigo-500/20">
                              Admin
                            </span>
                          )}
                        </div>
                        <p className={`text-xs mt-0.5 flex items-center gap-1.5 ${isDark ? 'text-slate-400' : 'text-slate-500'}`}>
                          <Mail className="w-3.5 h-3.5" />
                          {user.email || 'No email provided'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-4">
                      <div className="flex items-center gap-2">
                        {user.planType && (
                          <span className={`px-3 py-1 rounded-full text-xs font-medium capitalize ${
                            isDark ? 'bg-slate-800 text-slate-300' : 'bg-slate-100 text-slate-700'
                          }`}>
                            {user.planType} ({user.billingCycle || 'Monthly'})
                          </span>
                        )}
                        <span className={`px-2.5 py-1 rounded-full text-xs font-medium flex items-center gap-1 ${
                          user.isBlocked || user.isSuspended 
                            ? 'bg-rose-500/10 text-rose-500' 
                            : 'bg-emerald-500/10 text-emerald-500'
                        }`}>
                          {user.isBlocked || user.isSuspended ? <XCircle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                          {user.isBlocked ? 'Blocked' : user.isSuspended ? 'Suspended' : 'Active'}
                        </span>
                      </div>

                      <div className={`p-2 rounded-xl transition-colors ${isDark ? 'hover:bg-slate-800 text-slate-400' : 'hover:bg-slate-100 text-slate-500'}`}>
                        {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                      </div>
                    </div>
                  </div>

                  {/* Expandable Extended Details */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className={`border-t px-4 md:px-6 py-5 grid grid-cols-1 md:grid-cols-3 gap-6 ${
                          isDark ? 'border-slate-800 bg-slate-950/40' : 'border-slate-100 bg-slate-50/50'
                        }`}
                      >
                        {/* Column 1: Academic / Profile Info */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-semibold tracking-wider uppercase text-indigo-500 flex items-center gap-1.5">
                            <GraduationCap className="w-4 h-4" /> Academic Profile
                          </h4>
                          <div className="text-xs space-y-1.5">
                            <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Level:</span> {user.academicLevel || 'N/A'}</p>
                            <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Institution:</span> {user.institutionName || 'N/A'}</p>
                            <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Stream/Field:</span> {user.streamSpecialization || user.fieldOfInterest || 'N/A'}</p>
                            <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Graduation Year:</span> {user.graduationYear || 'N/A'}</p>
                          </div>
                        </div>

                        {/* Column 2: Platform Usage Stats */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-semibold tracking-wider uppercase text-indigo-500 flex items-center gap-1.5">
                            <Activity className="w-4 h-4" /> Platform Activity
                          </h4>
                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                              <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>Careers</p>
                              <p className="font-bold text-sm mt-0.5">{user.careerCreation || 0}</p>
                            </div>
                            <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                              <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>Assessments</p>
                              <p className="font-bold text-sm mt-0.5">{user.assessmentCreation || 0}</p>
                            </div>
                            <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                              <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>Interviews</p>
                              <p className="font-bold text-sm mt-0.5">{user.interviewCreation || 0}</p>
                            </div>
                            <div className={`p-2.5 rounded-xl border ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200'}`}>
                              <p className={isDark ? 'text-slate-400' : 'text-slate-500'}>Alerts</p>
                              <p className="font-bold text-sm mt-0.5">{user.alertCreation || 0}</p>
                            </div>
                          </div>
                        </div>

                        {/* Column 3: Billing & Dates */}
                        <div className="space-y-3">
                          <h4 className="text-xs font-semibold tracking-wider uppercase text-indigo-500 flex items-center gap-1.5">
                            <CreditCard className="w-4 h-4" /> Billing & Meta
                          </h4>
                          <div className="text-xs space-y-1.5">
                            <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Last Payment:</span> {user.lastPaymentDate ? new Date(user.lastPaymentDate).toLocaleDateString() : 'N/A'}</p>
                            <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Next Billing:</span> {user.nextBillingDate ? new Date(user.nextBillingDate).toLocaleDateString() : 'N/A'}</p>
                            <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>Joined:</span> {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</p>
                            <p><span className={isDark ? 'text-slate-400' : 'text-slate-500'}>User ID:</span> <span className="font-mono text-[10px]">{user.id}</span></p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
          )}
        </div>

        {/* Load More Button */}
        {nextCursor && !loading && (
          <div className="text-center pt-4">
            <button
              onClick={() => fetchUsers(nextCursor, true)}
              disabled={loadingMore}
              className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all shadow-sm ${
                isDark 
                  ? 'bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-200' 
                  : 'bg-white hover:bg-slate-100 border border-slate-200 text-slate-700'
              }`}
            >
              {loadingMore ? 'Loading more...' : 'Load More Users'}
            </button>
          </div>
        )}

      </div>
    </div>
  );
}