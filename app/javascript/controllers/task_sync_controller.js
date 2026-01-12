import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static targets = ["syncIcon", "syncText"]
  static values = { taskId: Number }

  connect() {
    console.log("Task sync controller connected for task:", this.taskIdValue)
  }

  async syncUser(event) {
    event.preventDefault()

    // Disable button and show loading state
    const button = event.currentTarget
    button.disabled = true
    this.syncTextTarget.textContent = "Sincronizando..."
    this.syncIconTarget.classList.add("animate-spin")

    try {
      const response = await fetch(`/tasks/${this.taskIdValue}/sync_user`, {
        method: "POST",
        headers: {
          "X-CSRF-Token": this.csrfToken,
          "Accept": "text/vnd.turbo-stream.html"
        }
      })

      if (response.ok) {
        const turboStream = await response.text()
        Turbo.renderStreamMessage(turboStream)
        console.log("Task synced successfully")
      } else {
        console.error("Sync failed:", response.statusText)
        alert("Failed to sync user data. Please try again.")
      }
    } catch (error) {
      console.error("Error syncing user:", error)
      alert("An error occurred while syncing. Please try again.")
    } finally {
      // Re-enable button and restore original state
      button.disabled = false
      this.syncTextTarget.textContent = "Sincronizar usuário"
      this.syncIconTarget.classList.remove("animate-spin")
    }
  }

  get csrfToken() {
    return document.querySelector("[name='csrf-token']").content
  }
}
