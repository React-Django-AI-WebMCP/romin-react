import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/common/ui/dialog';
import { Button } from '@/components/common/ui/button';
import type { TimeEntry } from '@/types';

interface DeleteConfirmModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  entry: TimeEntry | null;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  open,
  onOpenChange,
  entry,
  onConfirm,
}: DeleteConfirmModalProps) {
  const handleConfirm = () => {
    onConfirm();
    onOpenChange(false);
  };

  const handleCancel = () => onOpenChange(false);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Delete entry</DialogTitle>
        </DialogHeader>
        <p className="text-t10_body_2 text-text-primary">
          Are you sure you want to delete this entry?
          {entry && (
            <span className="mt-2 block text-text-secondary">
              {entry.taskName} — {entry.date}
            </span>
          )}
        </p>
        <DialogFooter>
          <Button type="button" variant="secondary" onClick={handleCancel}>
            No
          </Button>
          <Button type="button" onClick={handleConfirm} className="text-text-alerts-error">
            Yes
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
