'use client';

import type { ReactNode } from 'react';
import { Toast } from '@base-ui/react/toast';
import { CheckIcon, InfoIcon, XIcon, TriangleAlertIcon } from 'lucide-react';
import { notificationManager, type NotificationData } from '~/lib/ui/notifications';
import { usePortalContainer } from '~/lib/ui/portal';

type NotificationManager = ReturnType<typeof Toast.createToastManager<NotificationData>>;

function ToastStack(): ReactNode {
  const container = usePortalContainer();
  const { toasts } = Toast.useToastManager<NotificationData>();
  return (
    <Toast.Portal container={container}>
      <Toast.Viewport className="ui-toast-viewport">
        {toasts.map((item) => (
          <Toast.Root key={item.id} toast={item} className="ui-toast" data-severity={item.data?.severity} swipeDirection={['right', 'down']}>
            <Toast.Content className="flex items-start gap-3">
              <span className="text-primary mt-0.5" aria-hidden="true">
                {item.data?.severity === 'success' ? (
                  <CheckIcon className="size-4" />
                ) : item.data?.severity === 'error' ? (
                  <TriangleAlertIcon className="size-4" />
                ) : (
                  <InfoIcon className="size-4" />
                )}
              </span>
              <div className="min-w-0 flex-1">
                <Toast.Title className="text-sm font-medium" />
                <Toast.Description className="text-muted-foreground mt-1 text-xs" />
                <Toast.Action className="text-primary mt-2 text-sm underline underline-offset-4" />
              </div>
              <Toast.Close aria-label="关闭通知" className="ui-trigger p-1">
                <XIcon className="size-4" />
              </Toast.Close>
            </Toast.Content>
          </Toast.Root>
        ))}
      </Toast.Viewport>
    </Toast.Portal>
  );
}

export function NotificationProvider({ children, manager }: { children: ReactNode; manager?: NotificationManager }): ReactNode {
  return (
    <Toast.Provider toastManager={manager ?? notificationManager} limit={3} timeout={5000}>
      {children}
      <ToastStack />
    </Toast.Provider>
  );
}
