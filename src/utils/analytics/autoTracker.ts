import ga from '../../components/Analytics/gaInit';

/**
 * Utility for automatic DOM element tracking
 * This can be used to track clicks on elements without modifying their code
 */
export class AutoTracker {
  private isEnabled: boolean;

  constructor() {
    this.isEnabled = import.meta.env.VITE_ENVIRONMENT !== 'local';
  }

  /**
   * Setup automatic tracking for elements with data-track attribute
   * Usage: Add data-track="button-name" to any element
   */
  setupAutoTracking() {
    if (!this.isEnabled) return;

    // Track elements with data-track attribute
    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const trackedElement = target.closest('[data-track]') as HTMLElement;

      if (trackedElement) {
        const trackingName = trackedElement.getAttribute('data-track') || 'unknown';
        const trackingCategory = trackedElement.getAttribute('data-track-category') || 'auto';
        const trackingData = trackedElement.getAttribute('data-track-data');

        let additionalData = {};
        if (trackingData) {
          try {
            additionalData = JSON.parse(trackingData);
          } catch (e) {
            console.warn('Invalid tracking data JSON:', trackingData);
          }
        }

        ga.trackEvent('element_click', {
          element_name: trackingName,
          category: trackingCategory,
          element_type: trackedElement.tagName.toLowerCase(),
          ...additionalData,
        });
      }
    });

    // Track form submissions
    document.addEventListener('submit', (e) => {
      const form = e.target as HTMLFormElement;
      const trackingName = form.getAttribute('data-track-form') || form.name || 'unnamed-form';

      ga.trackEvent('form_submit', {
        form_name: trackingName,
      });
    });
  }

  /**
   * Track outbound links
   */
  setupOutboundLinkTracking() {
    if (!this.isEnabled) return;

    document.addEventListener('click', (e) => {
      const target = e.target as HTMLElement;
      const link = target.closest('a') as HTMLAnchorElement;

      if (link && link.href) {
        const currentDomain = window.location.hostname;
        const linkDomain = new URL(link.href).hostname;

        // Check if it's an outbound link
        if (linkDomain !== currentDomain && !link.href.startsWith('javascript:')) {
          ga.trackEvent('outbound_link', {
            link_url: link.href,
            link_text: link.textContent || '',
            link_domain: linkDomain,
          });
        }
      }
    });
  }

  /**
   * Track scroll depth
   */
  setupScrollTracking() {
    if (!this.isEnabled) return;

    let scrollDepths = [25, 50, 75, 100];
    let trackedDepths = new Set<number>();

    const trackScrollDepth = () => {
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      const scrollTop = window.scrollY;
      const scrollPercent = Math.round((scrollTop / (documentHeight - windowHeight)) * 100);

      scrollDepths.forEach((depth) => {
        if (scrollPercent >= depth && !trackedDepths.has(depth)) {
          trackedDepths.add(depth);
          ga.trackEvent('scroll_depth', {
            depth_percent: depth,
            page_path: window.location.pathname,
          });
        }
      });
    };

    let scrollTimeout: NodeJS.Timeout;
    window.addEventListener('scroll', () => {
      clearTimeout(scrollTimeout);
      scrollTimeout = setTimeout(trackScrollDepth, 150);
    });
  }

  /**
   * Track time on page
   */
  setupTimeTracking() {
    if (!this.isEnabled) return;

    const startTime = Date.now();

    const trackTimeOnPage = () => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000); // in seconds
      
      ga.trackEvent('time_on_page', {
        time_seconds: timeSpent,
        page_path: window.location.pathname,
      });
    };

    // Track when user leaves the page
    window.addEventListener('beforeunload', trackTimeOnPage);

    // Also track at intervals
    const intervals = [30, 60, 120, 300]; // 30s, 1m, 2m, 5m
    intervals.forEach((interval) => {
      setTimeout(() => {
        const timeSpent = Math.round((Date.now() - startTime) / 1000);
        ga.trackEvent('engagement_time', {
          time_seconds: timeSpent,
          page_path: window.location.pathname,
        });
      }, interval * 1000);
    });
  }

  /**
   * Track errors globally
   */
  setupErrorTracking() {
    if (!this.isEnabled) return;

    window.addEventListener('error', (e) => {
      ga.trackEvent('javascript_error', {
        error_message: e.message,
        error_filename: e.filename,
        error_line: e.lineno,
        error_column: e.colno,
        page_path: window.location.pathname,
      });
    });

    window.addEventListener('unhandledrejection', (e) => {
      ga.trackEvent('promise_rejection', {
        error_message: e.reason?.message || String(e.reason),
        page_path: window.location.pathname,
      });
    });
  }

  /**
   * Initialize all auto-tracking features
   */
  initializeAll() {
    this.setupAutoTracking();
    this.setupOutboundLinkTracking();
    this.setupScrollTracking();
    this.setupTimeTracking();
    this.setupErrorTracking();
  }
}

// Create singleton instance
export const autoTracker = new AutoTracker();

