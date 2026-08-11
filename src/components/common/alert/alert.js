import { toast } from "sonner";

export const showSuccess = (message) => {
  toast.success(message, {
    duration: 3000,
  });
};

export const showError = (message) => {
  toast.error(message, {
    duration: 4000,
  });
};

export const showInfo = (message) => {
  toast.info(message, {
    duration: 3000,
  });
};

export const showWarning = (message) => {
  toast.warning(message, {
    duration: 3000,
  });
};

export const showLoading = (message = "Please wait...") => {
  return toast.loading(message);
};

export const hideLoading = (toastId) => {
  toast.dismiss(toastId);
};
