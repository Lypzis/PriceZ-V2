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
      return await task()
    } finally {
      dialog.hide()
    }
  }

  return {
    runBlockingProgress
  }
}
