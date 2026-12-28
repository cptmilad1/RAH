import { useEffect, useState } from 'react'

const InstallPrompt = () => {
  const [installEvent, setInstallEvent] = useState(null)
  const [isOnline, setIsOnline] = useState(navigator.onLine)
  const [installed, setInstalled] = useState(
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true,
  )

  useEffect(() => {
    const handleInstallPrompt = (event) => {
      event.preventDefault()
      setInstallEvent(event)
    }
    const handleInstalled = () => {
      setInstalled(true)
      setInstallEvent(null)
    }
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('beforeinstallprompt', handleInstallPrompt)
    window.addEventListener('appinstalled', handleInstalled)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('beforeinstallprompt', handleInstallPrompt)
      window.removeEventListener('appinstalled', handleInstalled)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  const installApp = async () => {
    if (!installEvent) return
    await installEvent.prompt()
    await installEvent.userChoice
    setInstallEvent(null)
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[999] flex flex-col items-stretch gap-2 sm:left-auto sm:right-6 sm:max-w-sm">
      {!isOnline && (
        <p role="status" className="rounded-xl bg-amber-100 px-4 py-3 text-sm text-amber-950 shadow-lg">
          اتصال اینترنت قطع است. بعضی قابلیت‌ها در حالت آفلاین در دسترس نیستند.
        </p>
      )}
      {installEvent && !installed && (
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-black/10 bg-white p-3 shadow-xl">
          <div>
            <p className="font-semibold text-gray-900">اپلیکیشن راه</p>
            <p className="text-xs text-gray-600">برای دسترسی سریع‌تر نصبش کن.</p>
          </div>
          <button
            type="button"
            onClick={installApp}
            className="shrink-0 rounded-xl bg-emerald-800 px-4 py-2 text-sm font-medium text-white"
          >
            نصب اپ
          </button>
        </div>
      )}
    </div>
  )
}

export default InstallPrompt
