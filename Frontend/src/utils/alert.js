import Swal from "sweetalert2";

export const successAlert = (text) => {
  Swal.fire({
    position: "center",
    icon: "success",
    title: text,
    showConfirmButton: false,
    timer: 1500,
  });
  return;
};
export const errorAlert = (text) => {
  Swal.fire({
    position: "center",
    icon: "error",
    title: text,
    showConfirmButton: true,
  });
  return;
};

export const showErrorMessage = () => {
  Swal.fire({
    icon: "error",
    title: "Oops...",
    text: "Something went wrong!",
  });
  return;
};
