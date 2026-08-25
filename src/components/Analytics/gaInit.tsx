import ReactGA from "react-ga4";

export interface EventData {
  [key: string]: string | number | boolean; // Flexible to allow various data types for custom parameters
}

const googleAnalyticCode = `${import.meta.env.VITE_GOOGLE_ANALYTICS_TRACKING_ID}`;

const ga = {
  initGoogleAnalytics() {
    const trackingId = googleAnalyticCode;
    if (!trackingId) {
      console.warn("No tracking ID is found for Google Analytics");
      return;
    }

    if (typeof window !== "undefined") {
      ReactGA.initialize([
        {
          trackingId,
          gaOptions: {
            anonymizeIp: true,
            // debug_mode: true,
            // testMode: true, // this prevents sending events to GA4
          },
        },
      ]);
    }
  },

  setOption(key: string, value: unknown) {
    ReactGA.set({ [key]: value });
  },

  setUserId(userId: string | number) {
    this.setOption("userId", userId);
  },

  setUserIdentificationId(userId: string | number) {
    this.setOption("user_identification_id", userId);
    if (window['gtag']) {
      window['gtag']('config', googleAnalyticCode, {
        'user_properties': {
          'user_identification_id': userId
        }
      });
    }
  },

  // Use GA4's native page view tracking
  trackPageView(pageTitle?: string, pagePath?: string) {
    if (!pagePath) {
      pagePath = typeof window !== "undefined" ? window.location.pathname + window.location.search : "unknown";
    }

    if (!pageTitle) {
      pageTitle = document.title || "Untitled Page";
    }

    // For GA4, use the send method directly
    ReactGA.send({ 
      hitType: "pageview", 
      page: pagePath, 
      title: pageTitle 
    });
  },
  
  /**
   * Track GA4 event with custom parameters
   * @param eventName - The event name (e.g., 'login_attempt', 'button_click')
   * @param eventParams - Custom parameters for the event
   */
  trackEvent(eventName: string, eventParams?: Record<string, any>): void {
    ReactGA.event(eventName, eventParams);
  },

  /**
   * DEPRECATED: Legacy method for backward compatibility
   * Use trackEvent() instead for GA4
   */
  trackGoogleAnalyticsEvent(
    category: string,
    eventName: string,
    label: string,
    data?: EventData
  ): void {
    // Map old GA3 format to GA4
    ReactGA.event(eventName, {
      event_category: category,  // Store as custom parameter
      event_label: label,        // Store as custom parameter
      ...data,
    });
  },

  /**
   * DEPRECATED: Legacy method for backward compatibility
   * Use trackEvent() instead for GA4
   */
  trackGoogleAnalyticsEventObject({
    category,
    eventName,
    label,
    data,
  }: {
    category: string;
    eventName: string;
    label?: string;
    data?: EventData;
  }): void {
    ReactGA.event(eventName, {
      event_category: category,
      event_label: label || "default-label",
      ...data,
    });
  },
};

export default ga;