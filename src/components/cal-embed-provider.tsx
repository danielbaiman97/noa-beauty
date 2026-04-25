"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getCalApi } from "@calcom/embed-react";
import {
  bookingUrl,
  calEmbedJsUrl,
  calEmbedNamespace,
  calLink,
} from "@/lib/config";

type CalEmbedContextValue = {
  isCalModalOpen: boolean;
  openCalModal: () => void;
};

const CalEmbedContext = createContext<CalEmbedContextValue | null>(null);

function requestIdle(callback: () => void) {
  if ("requestIdleCallback" in window) {
    const idleId = window.requestIdleCallback(callback, { timeout: 1800 });

    return () => window.cancelIdleCallback(idleId);
  }

  const timeoutId = globalThis.setTimeout(callback, 900);

  return () => globalThis.clearTimeout(timeoutId);
}

export function CalEmbedProvider({ children }: { children: ReactNode }) {
  const [isCalModalOpen, setIsCalModalOpen] = useState(false);

  useEffect(() => {
    let isActive = true;

    const cancelIdle = requestIdle(() => {
      async function initCal() {
        const cal = await getCalApi({
          namespace: calEmbedNamespace,
          embedJsUrl: calEmbedJsUrl,
        });

        if (!isActive) {
          return;
        }

        cal("ui", {
          theme: "light",
          hideEventTypeDetails: false,
          layout: "month_view",
          cssVarsPerTheme: {
            light: {
              "cal-brand": "#5b3a2f",
              "cal-brand-emphasis": "#452c24",
              "cal-border-emphasis": "#c8ab78",
            },
            dark: {
              "cal-brand": "#5b3a2f",
              "cal-brand-emphasis": "#452c24",
              "cal-border-emphasis": "#c8ab78",
            },
          },
        });

        cal("preload", {
          calLink,
          type: "modal",
          options: { prerenderIframe: false },
        });

        cal("on", {
          action: "__closeIframe",
          callback: () => setIsCalModalOpen(false),
        });

        cal("on", {
          action: "linkFailed",
          callback: () => setIsCalModalOpen(false),
        });
      }

      initCal().catch((error) => {
        console.error(error);
      });
    });

    return () => {
      isActive = false;
      cancelIdle();
    };
  }, []);

  const value = useMemo(
    () => ({
      isCalModalOpen,
      openCalModal: () => {
        setIsCalModalOpen(true);

        getCalApi({
          namespace: calEmbedNamespace,
          embedJsUrl: calEmbedJsUrl,
        })
          .then((cal) => {
            cal("modal", {
              calLink,
              calOrigin: new URL(bookingUrl).origin,
              config: {
                layout: "month_view",
              },
            });
          })
          .catch((error) => {
            console.error(error);
            window.open(bookingUrl, "_blank", "noopener,noreferrer");
            setIsCalModalOpen(false);
          });

        window.setTimeout(() => {
          const modal = document.querySelector("cal-modal-box");

          if (!modal) {
            window.open(bookingUrl, "_blank", "noopener,noreferrer");
            setIsCalModalOpen(false);
          }
        }, 3500);
      },
    }),
    [isCalModalOpen],
  );

  return (
    <CalEmbedContext.Provider value={value}>{children}</CalEmbedContext.Provider>
  );
}

export function useCalEmbed() {
  const context = useContext(CalEmbedContext);

  if (!context) {
    throw new Error("useCalEmbed must be used inside CalEmbedProvider");
  }

  return context;
}
