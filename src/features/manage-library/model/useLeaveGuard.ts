import { onBeforeUnmount, onMounted, type Ref } from 'vue';
import { onBeforeRouteLeave } from 'vue-router';
import { useDialog } from 'naive-ui';

export function useLeaveGuard(isDirty: Ref<boolean>): void {
  const dialog = useDialog();

  onBeforeRouteLeave((_to, from) => {
    if (!from.meta.confirmLeave || !isDirty.value) return true;
    return new Promise<boolean>((resolve) => {
      dialog.warning({
        title: 'Незбережені зміни',
        content: 'Форму не збережено. Залишити сторінку?',
        positiveText: 'Залишити',
        negativeText: 'Скасувати',
        onPositiveClick: () => resolve(true),
        onNegativeClick: () => resolve(false),
        onClose: () => resolve(false),
        onMaskClick: () => resolve(false),
        onEsc: () => resolve(false),
      });
    });
  });

  const warnOnUnload = (event: BeforeUnloadEvent): void => {
    if (isDirty.value) event.preventDefault();
  };
  onMounted(() => window.addEventListener('beforeunload', warnOnUnload));
  onBeforeUnmount(() => window.removeEventListener('beforeunload', warnOnUnload));
}
