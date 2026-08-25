import { useCallback, useEffect, useRef } from 'react';
import ga from '../components/Analytics/gaInit';

/**
 * Hook for tracking GA events
 * Provides utility functions for tracking various user interactions
 */
export const useGATracking = () => {
  const isTrackingEnabled = import.meta.env.VITE_ENVIRONMENT !== 'local';

  /**
   * Track a button click event
   */
  const trackButtonClick = useCallback((buttonName: string, additionalData?: Record<string, any>) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('button_click', {
      button_name: buttonName,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a form submission
   */
  const trackFormSubmit = useCallback((formName: string, additionalData?: Record<string, any>) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('form_submit', {
      form_name: formName,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a form field interaction (focus/change)
   */
  const trackFormField = useCallback((
    fieldName: string,
    fieldType: string,
    action: 'focus' | 'blur' | 'change',
    additionalData?: Record<string, any>
  ) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('form_field_interaction', {
      field_name: fieldName,
      field_type: fieldType,
      action,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a link click
   */
  const trackLinkClick = useCallback((linkText: string, linkHref: string, additionalData?: Record<string, any>) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('link_click', {
      link_text: linkText,
      link_href: linkHref,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a tab/navigation change
   */
  const trackTabChange = useCallback((tabName: string, fromTab?: string, additionalData?: Record<string, any>) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('tab_change', {
      tab_name: tabName,
      from_tab: fromTab,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a modal/dialog open
   */
  const trackModalOpen = useCallback((modalName: string, additionalData?: Record<string, any>) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('modal_open', {
      modal_name: modalName,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a modal/dialog close
   */
  const trackModalClose = useCallback((modalName: string, additionalData?: Record<string, any>) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('modal_close', {
      modal_name: modalName,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a search query
   */
  const trackSearch = useCallback((searchQuery: string, searchContext?: string, additionalData?: Record<string, any>) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('search', {
      search_query: searchQuery,
      search_context: searchContext,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a file upload
   */
  const trackFileUpload = useCallback((
    fileName: string,
    fileType: string,
    fileSize: number,
    context?: string,
    additionalData?: Record<string, any>
  ) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('file_upload', {
      file_name: fileName,
      file_type: fileType,
      file_size: fileSize,
      context,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a file download
   */
  const trackFileDownload = useCallback((
    fileName: string,
    fileType: string,
    context?: string,
    additionalData?: Record<string, any>
  ) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('file_download', {
      file_name: fileName,
      file_type: fileType,
      context,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a filter/sort action
   */
  const trackFilterSort = useCallback((
    action: 'filter' | 'sort',
    filterType?: string,
    filterValue?: string,
    context?: string,
    additionalData?: Record<string, any>
  ) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('filter_sort', {
      action,
      filter_type: filterType,
      filter_value: filterValue,
      context,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a table action (row select, pagination, etc.)
   */
  const trackTableAction = useCallback((
    action: string,
    tableName?: string,
    additionalData?: Record<string, any>
  ) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('table_action', {
      action,
      table_name: tableName,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a generic custom event
   */
  const trackCustomEvent = useCallback((
    eventName: string,
    eventParams?: Record<string, any>
  ) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent(eventName, {
      timestamp: new Date().toISOString(),
      ...eventParams,
    });
  }, [isTrackingEnabled]);

  /**
   * Track an error
   */
  const trackError = useCallback((
    errorMessage: string,
    errorType?: string,
    context?: string,
    additionalData?: Record<string, any>
  ) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('error', {
      error_message: errorMessage,
      error_type: errorType,
      context,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  /**
   * Track a feature usage
   */
  const trackFeatureUsage = useCallback((
    featureName: string,
    action?: string,
    additionalData?: Record<string, any>
  ) => {
    if (!isTrackingEnabled) return;
    
    ga.trackEvent('feature_usage', {
      feature_name: featureName,
      action,
      timestamp: new Date().toISOString(),
      ...additionalData,
    });
  }, [isTrackingEnabled]);

  return {
    trackButtonClick,
    trackFormSubmit,
    trackFormField,
    trackLinkClick,
    trackTabChange,
    trackModalOpen,
    trackModalClose,
    trackSearch,
    trackFileUpload,
    trackFileDownload,
    trackFilterSort,
    trackTableAction,
    trackCustomEvent,
    trackError,
    trackFeatureUsage,
  };
};

/**
 * Hook to automatically track component mount/unmount
 */
export const useComponentTracking = (componentName: string, additionalData?: Record<string, any>) => {
  const { trackCustomEvent } = useGATracking();
  const hasTrackedMount = useRef(false);

  useEffect(() => {
    if (!hasTrackedMount.current) {
      trackCustomEvent('component_mount', {
        component_name: componentName,
        ...additionalData,
      });
      hasTrackedMount.current = true;
    }

    return () => {
      trackCustomEvent('component_unmount', {
        component_name: componentName,
        ...additionalData,
      });
    };
  }, [componentName, additionalData, trackCustomEvent]);
};

