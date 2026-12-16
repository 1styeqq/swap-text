import { useLayoutEffect, useRef, useState } from "react";
import styles from "./style.module.css";

/* buton ve link yazısı: metin değişince eski yazı hemen çekilir, yenisi kendi alt
   kenarının ardından yükselir. şak diye değişmez. ilk açılışta yükselmez, yalnız
   metin değişince. kutu yükselen yazıyı keser; yazı kutunun dışına taşmaz. */
export default function SwapText({ text, className }) {
  const [version, setVersion] = useState(0);
  const shown = useRef(text);

  // metin değişince sürümü artır: yeni öğe kendi yükselişiyle gelir. boyama öncesi
  // senkron yenilenir, eski ve yeni yazı aynı anda görünmez.
  useLayoutEffect(() => {
    if (shown.current === text) return;
    shown.current = text;
    setVersion((v) => v + 1);
  }, [text]);

  return (
    <span className={`${styles.clip} ${className ?? ""}`}>
      <span key={version} className={version ? styles.rise : undefined}>
        {text}
      </span>
    </span>
  );
}
