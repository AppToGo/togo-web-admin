"use client";

/**
 * Confirmación para eliminar definitivamente un lead, desde la tarjeta del
 * tablero o desde la ficha. Vale en cualquier etapa.
 */

import { useTranslations } from "next-intl";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { formatPhone } from "../utils/demo-leads.utils";
import { useDeleteDemoLead } from "../hooks/useDemoLeads";

interface LeadDeleteDialogProps {
  lead: { id: string; name?: string | null; phone?: string | null };
  isOpen: boolean;
  onClose: () => void;
  onDeleted?: () => void;
}

export function LeadDeleteDialog({
  lead,
  isOpen,
  onClose,
  onDeleted,
}: LeadDeleteDialogProps) {
  const t = useTranslations("admin-demo-leads");
  const deleteLead = useDeleteDemoLead();

  const handleConfirm = (e: React.MouseEvent) => {
    // Sigue abierto mientras borra, y si falla se puede reintentar.
    e.preventDefault();
    deleteLead.mutate(lead.id, {
      onSuccess: () => {
        onClose();
        onDeleted?.();
      },
    });
  };

  return (
    <AlertDialog
      open={isOpen}
      onOpenChange={(open) => !open && !deleteLead.isPending && onClose()}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t("detail.deleteConfirm")}</AlertDialogTitle>
          <AlertDialogDescription>
            {t("detail.deleteConfirmDescription", {
              name: lead.name || t("card.noName"),
              phone: formatPhone(lead.phone),
            })}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={deleteLead.isPending}>
            {t("detail.cancel")}
          </AlertDialogCancel>
          <AlertDialogAction
            onClick={handleConfirm}
            disabled={deleteLead.isPending}
            className="bg-red-600 hover:bg-red-700"
          >
            {deleteLead.isPending ? t("detail.deleting") : t("detail.delete")}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
