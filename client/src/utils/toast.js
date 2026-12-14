import { toast } from "react-toastify";

const commonToastOptions = {
    position: "top-right",
    autoClose: 3000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
};

export const successToast = (message) => {
    toast.success(message, commonToastOptions);
}

export const errorToast = (message) => {
    toast.error(message, commonToastOptions);
}