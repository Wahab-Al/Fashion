import Swal from 'sweetalert2'

/**
 * The single place that talks to SweetAlert2.
 * Previously every component hand-rolled its own Swal.fire config
 * (6+ slightly different copies of the same toast).
 */
const toastOptions = {
  icon: 'success',
  iconColor: 'rgb(255, 123, 0)',
  background: '#1a1a1a',
  color: '#fff',
  toast: true,
  position: 'top-end',
  showConfirmButton: false,
  timer: 2500,
  timerProgressBar: true,
}

export const notifySuccess = (title, text) =>
  Swal.fire({ ...toastOptions, title, text })

export const notifyAddedToCart = (title, quantity = 1) =>
  notifySuccess('Added to Cart!', `${quantity} × ${title} added to your bag.`)

export const notifyError = (title, text) =>
  Swal.fire({ title, text, icon: 'error', showConfirmButton: true })

/** Blocking-style confirmations (login/logout/payment), not toasts. */
export const notifyDone = (title, text) =>
  Swal.fire({ icon: 'success', title, text, timer: 1500, showConfirmButton: false })
