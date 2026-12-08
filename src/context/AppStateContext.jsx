import { useCallback, useState } from 'react';
import { readStorage, removeStorage, writeStorage } from '../utils/storage.js';
import { triggerHaptic } from '../utils/haptics.js';
import { AppStateContext } from './useAppState.js';

const STORAGE_KEYS = {
  inquiryDraft: 'apeg_inquiry_draft_v1',
  demoInquiries: 'apeg_demo_inquiries_v1',
  demoMeetings: 'apeg_demo_meetings_v1',
  savedIds: 'apeg_saved_content_v1',
  recentTopics: 'apeg_recent_topics_v1',
  preferences: 'apeg_preferences_v1',
};

const DEFAULT_PREFERENCES = {
  hapticsEnabled: true,
};

/**
 * Provides local persistence for saved content, inquiry drafts,
 * demo inquiry/meeting submissions, recent views, and basic app preferences.
 */
export function AppStateProvider({ children }) {
  const [inquiryDraft, setInquiryDraft] = useState(() =>
    readStorage(STORAGE_KEYS.inquiryDraft, null)
  );
  const [demoInquiries, setDemoInquiries] = useState(() =>
    readStorage(STORAGE_KEYS.demoInquiries, [])
  );
  const [demoMeetings, setDemoMeetings] = useState(() =>
    readStorage(STORAGE_KEYS.demoMeetings, [])
  );
  const [savedItems, setSavedItems] = useState(() =>
    readStorage(STORAGE_KEYS.savedIds, [])
  );
  const [recentTopics, setRecentTopics] = useState(() =>
    readStorage(STORAGE_KEYS.recentTopics, [])
  );
  const [preferences, setPreferences] = useState(() =>
    readStorage(STORAGE_KEYS.preferences, DEFAULT_PREFERENCES)
  );

  const hapticTap = useCallback(
    () => triggerHaptic(preferences.hapticsEnabled),
    [preferences.hapticsEnabled]
  );

  const saveInquiryDraft = useCallback(
    (draft) => {
      const nextDraft = {
        ...draft,
        updatedAt: new Date().toISOString(),
      };
      setInquiryDraft(nextDraft);
      writeStorage(STORAGE_KEYS.inquiryDraft, nextDraft);
      hapticTap();
    },
    [hapticTap]
  );

  const clearInquiryDraft = useCallback(() => {
    setInquiryDraft(null);
    removeStorage(STORAGE_KEYS.inquiryDraft);
  }, []);

  const addDemoInquiry = useCallback(
    (inquiry) => {
      const record = {
        id: `inq-${Date.now()}`,
        category: inquiry.category,
        fullName: inquiry.fullName.trim(),
        email: inquiry.email.trim(),
        phone: inquiry.phone.trim(),
        message: inquiry.message.trim(),
        createdAt: new Date().toISOString(),
        status: 'Demo Submitted (Not Sent to APEG)',
      };
      setDemoInquiries((prev) => {
        const next = [record, ...prev];
        writeStorage(STORAGE_KEYS.demoInquiries, next);
        return next;
      });
      hapticTap();
      return record;
    },
    [hapticTap]
  );

  const addDemoMeeting = useCallback(
    (meeting) => {
      const record = {
        id: `mtg-${Date.now()}`,
        purpose: meeting.purpose,
        preferredDate: meeting.preferredDate,
        preferredTime: meeting.preferredTime,
        message: meeting.message.trim(),
        createdAt: new Date().toISOString(),
        status: 'Demo Request (Not Scheduled)',
      };
      setDemoMeetings((prev) => {
        const next = [record, ...prev];
        writeStorage(STORAGE_KEYS.demoMeetings, next);
        return next;
      });
      hapticTap();
      return record;
    },
    [hapticTap]
  );

  const toggleSavedTopic = useCallback(
    (topicId) => {
      setSavedItems((prev) => {
        const exists = prev.some((item) => item.id === topicId);
        const next = exists
          ? prev.filter((item) => item.id !== topicId)
          : [{ id: topicId, savedAt: new Date().toISOString() }, ...prev];
        writeStorage(STORAGE_KEYS.savedIds, next);
        return next;
      });
      hapticTap();
    },
    [hapticTap]
  );

  const removeSavedTopic = useCallback(
    (topicId) => {
      setSavedItems((prev) => {
        const next = prev.filter((item) => item.id !== topicId);
        writeStorage(STORAGE_KEYS.savedIds, next);
        return next;
      });
      hapticTap();
    },
    [hapticTap]
  );

  const isTopicSaved = useCallback(
    (topicId) => savedItems.some((item) => item.id === topicId),
    [savedItems]
  );

  const recordRecentTopic = useCallback((topicId) => {
    setRecentTopics((prev) => {
      const filtered = prev.filter((item) => item.id !== topicId);
      const next = [
        { id: topicId, viewedAt: new Date().toISOString() },
        ...filtered,
      ].slice(0, 4);
      writeStorage(STORAGE_KEYS.recentTopics, next);
      return next;
    });
  }, []);

  const updatePreferences = useCallback((patch) => {
    setPreferences((prev) => {
      const next = { ...prev, ...patch };
      writeStorage(STORAGE_KEYS.preferences, next);
      return next;
    });
  }, []);

  const clearAllLocalData = useCallback(() => {
    setInquiryDraft(null);
    setDemoInquiries([]);
    setDemoMeetings([]);
    setSavedItems([]);
    setRecentTopics([]);
    Object.values(STORAGE_KEYS).forEach((key) => {
      if (key !== STORAGE_KEYS.preferences) {
        removeStorage(key);
      }
    });
    hapticTap();
  }, [hapticTap]);

  return (
    <AppStateContext.Provider
      value={{
        inquiryDraft,
        demoInquiries,
        demoMeetings,
        savedItems,
        recentTopics,
        preferences,
        hapticTap,
        saveInquiryDraft,
        clearInquiryDraft,
        addDemoInquiry,
        addDemoMeeting,
        toggleSavedTopic,
        removeSavedTopic,
        isTopicSaved,
        recordRecentTopic,
        updatePreferences,
        clearAllLocalData,
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
}
