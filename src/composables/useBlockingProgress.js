import { useQuasar } from "quasar"

export function useBlockingProgress () {
  const $q = useQuasar()

  async function runBlockingProgress ({ message, task }) {
    const dialog = $q.dialog({
      message,
      progress: true,
      persistent: true,
      ok: false
    })

    try {
      await nextFrame()
      return await Promise.resolve().then(task)
    } finally {
      // Hide immediately and once again on next frame to avoid transition race conditions.
      dialog.hide()
      await nextFrame()
      dialog.hide()
    }
  }

  return {
    runBlockingProgress
  }
}

function nextFrame () {
  return new Promise((resolve) => {
    requestAnimationFrame(() => resolve())
  })
}
