import { useState, useEffect } from 'react'

const messagesMap = {
  en: {
    d: "Unable to load page resources. Please refresh and try again.",
    b: "Reload",
    logo: "DeepSeek"
  },
  zh: {
    d: "页面资源加载异常，请刷新重试",
    b: "重新加载",
    logo: "DeepSeek"
  }
}

function App() {
  const [lang, setLang] = useState('en')

  useEffect(() => {
    const detectLanguage = () => {
      const languages = navigator.languages || [navigator.language || '']
      for (let lang of languages) {
        const code = lang.toLowerCase().split('-')[0]
        if (code === 'zh') return 'zh'
        if (code === 'en') return 'en'
      }
      return 'en'
    }
    setLang(detectLanguage())
  }, [])

  const t = messagesMap[lang] || messagesMap.en

  const handleReload = () => {
    if (window.collectEvent) {
      try {
        window.collectEvent('scriptLoadError', { source: 'react_fallback' })
      } catch (e) {}
    }
    window.location.reload()
  }

  return (
    <>
      <div className="_sri-logo">
        <img
          src="https://fe-static.deepseek.com/chat/static/web-logo.svg"
          alt={t.logo}
          width="143"
          height="23"
        />
      </div>
      <div className="_sri-ck">
        <img
          className="img"
          src="https://fe-static.deepseek.com/chat/static/web-error-logo.svg"
          alt=""
          width="100"
          height="100"
        />
        <p className="desc">{t.d}</p>
        <button className="btn" onClick={handleReload}>
          {t.b}
        </button>
      </div>
    </>
  )
}

export default App