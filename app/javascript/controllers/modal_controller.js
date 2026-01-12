import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  connect() {
    console.log("Modal controller connected", this.element)
  }

  open(event) {
    event.preventDefault()
    const modalId = event.currentTarget.dataset.modalTarget

    console.log("Opening modal:", modalId)

    const modal = document.getElementById(modalId)
    const backdrop = document.getElementById("modal_backdrop")

    if (modal && backdrop) {
      modal.classList.remove("hidden")
      backdrop.classList.remove("hidden")
      document.body.style.overflow = "hidden"
      console.log("Modal opened successfully")
    } else {
      console.error("Modal or backdrop not found:", { modal, backdrop })
    }
  }

  close(event) {
    event.preventDefault()
    event.stopPropagation()

    console.log("Closing modal from:", event.currentTarget)

    // Busca o modal mais próximo do botão clicado
    let modal = event.currentTarget.closest("[role='dialog']")

    console.log("Found modal:", modal)

    const backdrop = document.getElementById("modal_backdrop")

    if (modal) {
      modal.classList.add("hidden")
      console.log("Modal hidden")
    } else {
      console.warn("Modal not found, trying to close all")
      this.closeAllModals()
      return
    }

    if (backdrop) {
      backdrop.classList.add("hidden")
    }
    document.body.style.overflow = "auto"
  }

  closeOnBackdrop(event) {
    if (event.target === event.currentTarget) {
      event.preventDefault()
      console.log("Closing from backdrop click")
      this.closeAllModals()
    }
  }

  closeOnEscape(event) {
    if (event.key === "Escape") {
      console.log("Closing from ESC key")
      this.closeAllModals()
    }
  }

  closeAllModals() {
    console.log("Closing all modals")
    const openModals = document.querySelectorAll("[role='dialog']:not(.hidden)")
    openModals.forEach(modal => {
      modal.classList.add("hidden")
    })
    const backdrop = document.getElementById("modal_backdrop")
    if (backdrop) {
      backdrop.classList.add("hidden")
    }
    document.body.style.overflow = "auto"
  }
}
