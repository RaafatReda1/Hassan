export type DialogTone = "danger" | "warning" | "info" | "success";

export interface DialogOptions {
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  tone?: DialogTone;
  mode?: "confirm" | "alert";
}

export interface DialogRequest {
  opts: DialogOptions;
  resolve: (confirmed: boolean) => void;
}

type Handler = (req: DialogRequest) => void;
let handler: Handler | null = null;

export function registerDialogHandler(fn: Handler | null) {
  handler = fn;
}

export function confirmDialog(opts: Omit<DialogOptions, "mode">): Promise<boolean> {
  if (!handler) return Promise.resolve(false);
  return new Promise((resolve) => handler!({ opts: { ...opts, mode: "confirm" }, resolve }));
}

export function alertDialog(opts: Omit<DialogOptions, "mode" | "cancelText">): Promise<void> {
  if (!handler) return Promise.resolve();
  return new Promise((resolve) => handler!({ opts: { ...opts, mode: "alert" }, resolve: () => resolve() }));
}
