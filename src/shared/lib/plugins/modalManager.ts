/**
 *
 */
// eslint-disable-next-line @stylistic/padded-blocks
export class ModalManager {
  private static instance: ModalManager | null = null;

  private modals: Map<string, string> = new Map();

  private constructor() {
    this.bindEvents();
  }

  static getInstance(): ModalManager {
    if (!ModalManager.instance) {
      ModalManager.instance = new ModalManager();
    }
    return ModalManager.instance;
  }

  private bindEvents() {
    document.addEventListener("click", (e) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-close-modal]")) {
        this.close(target.closest("[data-modal-id]")?.id || "");
      }
    });
  }

  open(id: string, content: string) {
    if (this.modals.has(id)) {
      return;
    }

    const modal = document.createElement("div");
    modal.id = id;
    modal.classList.add("modalInstance");
    modal.dataset.modalId = id;

    modal.innerHTML = content;
    // modal.appendChild(content);

    document.body.classList.add("modal-active");
    document.body.appendChild(modal);

    this.modals.set(id, modal);
  }

  close(id: string) {
    const modal: any = this.modals.get(id);
    if (!modal) {
      return;
    }

    modal.remove();
    this.modals.delete(id);

    if (this.modals.size === 0) {
      document.body.classList.remove("modal-active");
    }
  }
}
