import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  defaultContentBundle,
  fetchAllContent,
  type ContentBundle,
} from '../services/contentService';
import { buildWhatsAppUrlFor } from '../data/siteConfig';

interface ContentContextValue extends ContentBundle {
  loading: boolean;
  refreshContent: () => Promise<void>;
  getWhatsAppUrl: (customMessage?: string) => string;
}

const ContentContext = createContext<ContentContextValue>({
  ...defaultContentBundle,
  loading: false,
  refreshContent: async () => {},
  getWhatsAppUrl: (customMessage?: string) =>
    buildWhatsAppUrlFor(
      defaultContentBundle.siteConfig.whatsappNumber,
      customMessage ?? defaultContentBundle.siteConfig.defaultWhatsappMessage
    ),
});

export function ContentProvider({ children }: { children: ReactNode }) {
  const [bundle, setBundle] = useState<ContentBundle>(defaultContentBundle);
  const [loading, setLoading] = useState(false);

  const refreshContent = useCallback(async () => {
    setLoading(true);
    try {
      const next = await fetchAllContent();
      setBundle(next);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetchAllContent().then((next) => {
      if (active) {
        setBundle(next);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  const getWhatsAppUrl = useCallback(
    (customMessage?: string) =>
      buildWhatsAppUrlFor(
        bundle.siteConfig.whatsappNumber,
        customMessage ?? bundle.siteConfig.defaultWhatsappMessage
      ),
    [bundle.siteConfig.defaultWhatsappMessage, bundle.siteConfig.whatsappNumber]
  );

  const value = useMemo<ContentContextValue>(
    () => ({
      ...bundle,
      loading,
      refreshContent,
      getWhatsAppUrl,
    }),
    [bundle, getWhatsAppUrl, loading, refreshContent]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useContent() {
  return useContext(ContentContext);
}
