
'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Bell,
  CheckCheck,
  Check,
  Trash2,
  Loader2,
  RefreshCw,
  RotateCcw,
} from 'lucide-react';
import { useTheme } from '@/app/context/ThemeContext';
import Cookies from 'js-cookie';
import { notificationApi, type Notification } from '@/app/utils/account/notifications';

interface NotificationsProps {
  userId: string;
  pollIntervalMs?: number;
}

type FilterTab = 'all' | 'unread';

function formatRelativeTime(isoDate: string): string {
  const timestamp = new Date(isoDate).getTime();
  if (Number.isNaN(timestamp)) return 'Just now';

  const diffSeconds = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSeconds < 60) return `${diffSeconds}s ago`;

  const diffMinutes = Math.floor(diffSeconds / 60);
  if (diffMinutes < 60) return `${diffMinutes}m ago`;

  const diffHours = Math.floor(diffMinutes / 60);
  if (diffHours < 24) return `${diffHours}h ago`;

  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `${diffDays}d ago`;

  return new Date(isoDate).toLocaleDateString(undefined, {
    month: 'short',
    day: 'numeric',
  });
}

function resolveUserId(propUserId?: string): string | null {
  if (propUserId) return propUserId;
  if (typeof window === 'undefined') return null;

  try {
    const directId =  Cookies.get('userId');
    if (directId) return directId;

    const storageKey = `user_profile_${directId}`;
    const rawUser = localStorage.getItem(storageKey);
    if (rawUser) {
      const parsed = JSON.parse(rawUser);
      if (parsed?.id) return String(parsed.id);
      if (parsed?._id) return String(parsed._id);
    }
  } catch {
    // Ignore storage parse errors
  }

  return null;
}

const Notifications: React.FC<NotificationsProps> = ({
  userId: propUserId,
  pollIntervalMs = 300000,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const containerRef = useRef<HTMLDivElement | null>(null);
  const resolvedUserId = resolveUserId(propUserId);

  const [showNotifications, setShowNotifications] = useState(false);
  const [activeTab, setActiveTab] = useState<FilterTab>('all');
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isMarkingAll, setIsMarkingAll] = useState<boolean>(false);
  const [busyId, setBusyId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const fetchNotificationsAndCount = useCallback(
    async (silent = false) => {
      if (!resolvedUserId) return;

      if (!silent) {
        setIsLoading(true);
      }
      setError(null);

      try {
        const [items, countRes] = await Promise.all([
          notificationApi.getByUser(resolvedUserId),
          notificationApi.getUnreadCount(resolvedUserId),
        ]);

        const list = Array.isArray(items) ? items : [];
        setNotifications(list);
        setUnreadCount(
          typeof countRes?.count === 'number'
            ? countRes.count
            : list.filter((n) => !n.isRead).length
        );
      } catch (err) {
        const message =
          err instanceof Error ? err.message : 'Unable to load notifications.';
        setError(message);
      } finally {
        if (!silent) {
          setIsLoading(false);
        }
      }
    },
    [resolvedUserId]
  );

  // Initial load + periodic background refresh
  useEffect(() => {
    if (!resolvedUserId) return;

    fetchNotificationsAndCount(false);

    if (pollIntervalMs <= 0) return;
    const timer = window.setInterval(() => {
      fetchNotificationsAndCount(true);
    }, pollIntervalMs);

    return () => window.clearInterval(timer);
  }, [resolvedUserId, pollIntervalMs, fetchNotificationsAndCount]);

  // Close dropdown on outside click or Escape key
  useEffect(() => {
    if (!showNotifications) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowNotifications(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowNotifications(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [showNotifications]);

  const handleToggleOpen = () => {
    const nextState = !showNotifications;
    setShowNotifications(nextState);
    if (nextState && resolvedUserId) {
      fetchNotificationsAndCount(true);
    }
  };

  /**
   * Marks a single notification as read via backend API (`PUT /read/:id`),
   * or toggles local read/unread state when already read.
   */
  const handleToggleReadState = async (item: Notification) => {
    if (!item.isRead) {
      setBusyId(item.id);
      setError(null);

      // Optimistic update
      setNotifications((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n))
      );
      setUnreadCount((prev) => Math.max(0, prev - 1));

      try {
        const updated = await notificationApi.markAsRead(item.id);
        setNotifications((prev) =>
          prev.map((n) => (n.id === item.id ? { ...n, ...updated, isRead: true } : n))
        );
      } catch (err) {
        // Revert on failure
        setNotifications((prev) =>
          prev.map((n) => (n.id === item.id ? { ...n, isRead: false } : n))
        );
        setUnreadCount((prev) => prev + 1);
        setError(
          err instanceof Error ? err.message : 'Failed to mark notification as read.'
        );
      } finally {
        setBusyId(null);
      }
    } else {
      // Local unread toggle (since backend exposes `/read/:id`, toggling back to unread updates UI state)
      setNotifications((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, isRead: false } : n))
      );
      setUnreadCount((prev) => prev + 1);
    }
  };

  /**
   * Explicitly marks an unread item as read (`PUT /read/:id`)
   */
  const handleMarkSingleRead = async (
    e: React.MouseEvent,
    item: Notification
  ) => {
    e.stopPropagation();
    if (item.isRead) return;

    setBusyId(item.id);
    setError(null);

    setNotifications((prev) =>
      prev.map((n) => (n.id === item.id ? { ...n, isRead: true } : n))
    );
    setUnreadCount((prev) => Math.max(0, prev - 1));

    try {
      const updated = await notificationApi.markAsRead(item.id);
      setNotifications((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, ...updated, isRead: true } : n))
      );
    } catch (err) {
      setNotifications((prev) =>
        prev.map((n) => (n.id === item.id ? { ...n, isRead: false } : n))
      );
      setUnreadCount((prev) => prev + 1);
      setError(
        err instanceof Error ? err.message : 'Failed to mark notification as read.'
      );
    } finally {
      setBusyId(null);
    }
  };

  /**
   * Marks all notifications as read for the user (`PUT /read-all/:userId`)
   */
  const handleMarkAllRead = async () => {
    if (!resolvedUserId || unreadCount === 0 || isMarkingAll) return;

    const previousItems = notifications;
    const previousUnread = unreadCount;

    setIsMarkingAll(true);
    setError(null);

    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    setUnreadCount(0);

    try {
      await notificationApi.markAllAsRead(resolvedUserId);
    } catch (err) {
      setNotifications(previousItems);
      setUnreadCount(previousUnread);
      setError(
        err instanceof Error ? err.message : 'Failed to mark all notifications as read.'
      );
    } finally {
      setIsMarkingAll(false);
    }
  };

  /**
   * Deletes a single notification (`DELETE /:id`)
   */
  const handleDelete = async (e: React.MouseEvent, item: Notification) => {
    e.stopPropagation();
    setBusyId(item.id);
    setError(null);

    const previousItems = notifications;
    const previousUnread = unreadCount;

    setNotifications((prev) => prev.filter((n) => n.id !== item.id));
    if (!item.isRead) {
      setUnreadCount((prev) => Math.max(0, prev - 1));
    }

    try {
      await notificationApi.delete(item.id);
    } catch (err) {
      setNotifications(previousItems);
      setUnreadCount(previousUnread);
      setError(
        err instanceof Error ? err.message : 'Failed to delete notification.'
      );
    } finally {
      setBusyId(null);
    }
  };

  const visibleNotifications =
    activeTab === 'unread'
      ? notifications.filter((n) => !n.isRead)
      : notifications;

  return (
    <div ref={containerRef} className="relative inline-block">
      {/* Bell Trigger Button */}
      <button
        type="button"
        onClick={handleToggleOpen}
        aria-label="Notifications"
        aria-expanded={showNotifications}
        className={`p-2 rounded-xl borde transition-colors relative focus:outline-none 
          focus:ring-2 focus:ring-emerald-500/40 ${
          isDark
            ? 'text-zinc-300 hover:bg-zinc-900 bg-zinc-900 border-zinc-800'
            : 'text-zinc-700 hover:bg-zinc-100 bg-white border-zinc-200'
        }`}
      >
        <Bell className="w-5 h-5 sm:w-6 sm:h-6" />

        {unreadCount > 0 && (
          <span
            className="absolute -top-1 -right-1 min-w-4.5 h-4.5  px-1 inline-flex items-center justify-center
            text-[10px] font-bold leading-none text-white bg-rose-600 rounded-full ring-2 ring-white dark:ring-zinc-950"
          >
            {unreadCount > 99 ? '99+' : unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown Popover */}
      <AnimatePresence>
        {showNotifications && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            className={`absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-sm sm:w-96 rounded-2xl border shadow-2xl z-50 overflow-hidden ${
              isDark
                ? 'bg-zinc-900 border-zinc-800 text-white'
                : 'bg-white border-zinc-200 text-zinc-900'
            }`}
          >
            {/* Header */}
            <div
              className={`px-4 py-3 border-b flex items-center justify-between gap-2 ${
                isDark ? 'border-zinc-800' : 'border-zinc-200'
              }`}
            >
              <div className="flex items-center gap-2">
                <h4 className="text-xs sm:text-sm font-bold tracking-tight">
                  Notifications
                </h4>
                {unreadCount > 0 && (
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                      isDark
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800/70'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {unreadCount} unread
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => fetchNotificationsAndCount(false)}
                  disabled={isLoading || !resolvedUserId}
                  title="Refresh notifications"
                  className={`p-1.5 rounded-lg transition-colors disabled:opacity-40 ${
                    isDark
                      ? 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                      : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100'
                  }`}
                >
                  <RefreshCw
                    className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`}
                  />
                </button>

                <button
                  type="button"
                  onClick={handleMarkAllRead}
                  disabled={unreadCount === 0 || isMarkingAll}
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed ${
                    isDark
                      ? 'text-emerald-400 hover:text-emerald-300'
                      : 'text-emerald-600 hover:text-emerald-700'
                  }`}
                >
                  {isMarkingAll ? (
                    <Loader2 className="w-3 h-3 animate-spin" />
                  ) : (
                    <CheckCheck className="w-3.5 h-3.5" />
                  )}
                  <span>Mark all read</span>
                </button>
              </div>
            </div>

            {/* Filter Tabs (All / Unread) */}
            <div
              className={`px-4 py-2 border-b flex items-center gap-1.5 ${
                isDark
                  ? 'bg-zinc-950/50 border-zinc-800'
                  : 'bg-zinc-50 border-zinc-200'
              }`}
            >
              {(['all', 'unread'] as FilterTab[]).map((tab) => {
                const selected = activeTab === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition-colors ${
                      selected
                        ? isDark
                          ? 'bg-zinc-800 text-white'
                          : 'bg-white text-zinc-900 shadow-2xs border border-zinc-200'
                        : isDark
                        ? 'text-zinc-400 hover:text-zinc-200'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {tab}
                    {tab === 'unread' && unreadCount > 0 ? ` (${unreadCount})` : ''}
                  </button>
                );
              })}
            </div>

            {/* Error Banner */}
            {error && (
              <div
                className={`px-4 py-2 text-[11px] border-b ${
                  isDark
                    ? 'bg-rose-950/50 text-rose-300 border-rose-900/60'
                    : 'bg-rose-50 text-rose-700 border-rose-200'
                }`}
              >
                {error}
              </div>
            )}

            {/* Notification List */}
            <div className="max-h-80 overflow-y-auto p-3 space-y-2.5">
              {!resolvedUserId ? (
                <div
                  className={`py-8 px-4 text-center text-xs ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  Sign in to view your notifications.
                </div>
              ) : isLoading && notifications.length === 0 ? (
                <div className="py-8 flex flex-col items-center justify-center gap-2 text-xs text-zinc-400">
                  <Loader2 className="w-5 h-5 animate-spin text-emerald-500" />
                  <span>Loading notifications...</span>
                </div>
              ) : visibleNotifications.length === 0 ? (
                <div
                  className={`py-8 px-4 text-center text-xs ${
                    isDark ? 'text-zinc-400' : 'text-zinc-500'
                  }`}
                >
                  {activeTab === 'unread'
                    ? 'You have no unread notifications.'
                    : 'No notifications yet.'}
                </div>
              ) : (
                visibleNotifications.map((item) => {
                  const isBusy = busyId === item.id;
                  return (
                    <div
                      key={item.id}
                      onClick={() => handleToggleReadState(item)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleToggleReadState(item);
                        }
                      }}
                      className={`group text-xs p-3 rounded-xl border transition-all cursor-pointer ${
                        !item.isRead
                          ? isDark
                            ? 'bg-zinc-950 border-emerald-500/40 hover:border-emerald-400/70'
                            : 'bg-emerald-50/40 border-emerald-200 hover:border-emerald-300'
                          : isDark
                          ? 'bg-zinc-950/50 border-zinc-800/80 opacity-80 hover:opacity-100'
                          : 'bg-zinc-50/70 border-zinc-200/80 opacity-85 hover:opacity-100'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-2 min-w-0">
                          <span
                            className={`mt-1 w-2 h-2 rounded-full shrink-0 ${
                              !item.isRead
                                ? 'bg-emerald-500'
                                : isDark
                                ? 'bg-zinc-700'
                                : 'bg-zinc-300'
                            }`}
                          />
                          <div className="min-w-0">
                            <p
                              className={`font-semibold leading-snug wrap-break-word ${
                                isDark ? 'text-zinc-100' : 'text-zinc-900'
                              }`}
                            >
                              {item.title}
                            </p>
                            <p
                              className={`text-[11px] mt-1 leading-relaxed wrap-break-word ${
                                isDark ? 'text-zinc-400' : 'text-zinc-600'
                              }`}
                            >
                              {item.description}
                            </p>
                            <div className="flex items-center gap-2 mt-1.5">
                              <span className="text-[10px] text-zinc-400">
                                {formatRelativeTime(item.createdAt)}
                              </span>
                              <span
                                className={`text-[10px] font-medium ${
                                  !item.isRead
                                    ? isDark
                                      ? 'text-emerald-400'
                                      : 'text-emerald-600'
                                    : isDark
                                    ? 'text-zinc-500'
                                    : 'text-zinc-400'
                                }`}
                              >
                                • {!item.isRead ? 'Unread' : 'Read'}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Item Actions: Mark Read / Toggle Unread & Delete */}
                        <div className="flex items-center gap-1 shrink-0">
                          {isBusy ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin text-emerald-500" />
                          ) : !item.isRead ? (
                            <button
                              type="button"
                              onClick={(e) => handleMarkSingleRead(e, item)}
                              title="Mark as read"
                              className={`p-1 rounded-lg transition-colors ${
                                isDark
                                  ? 'text-emerald-400 hover:bg-zinc-800'
                                  : 'text-emerald-600 hover:bg-emerald-100/70'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleReadState(item);
                              }}
                              title="Mark as unread"
                              className={`p-1 rounded-lg transition-colors ${
                                isDark
                                  ? 'text-zinc-500 hover:text-zinc-200 hover:bg-zinc-800'
                                  : 'text-zinc-400 hover:text-zinc-700 hover:bg-zinc-200/70'
                              }`}
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={(e) => handleDelete(e, item)}
                            title="Delete notification"
                            className={`p-1 rounded-lg transition-colors ${
                              isDark
                                ? 'text-zinc-500 hover:text-rose-400 hover:bg-zinc-800'
                                : 'text-zinc-400 hover:text-rose-600 hover:bg-rose-50'
                            }`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Notifications;


