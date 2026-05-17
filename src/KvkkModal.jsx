import React, { useEffect } from "react";

export function KvkkModal({ open, onClose }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="modalOverlay" role="presentation" onClick={onClose}>
      <div
        className="modalPanel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="kvkk-modal-title"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="modalClose" onClick={onClose} aria-label="Kapat">
          ×
        </button>
        <h2 id="kvkk-modal-title" className="modalTitle">
          KVKK aydınlatma metni
        </h2>
        <div className="modalBody">
          <p>
            <strong>Veri sorumlusu:</strong> StokBurada (&quot;Şirket&quot;), 6698 sayılı Kişisel
            Verilerin Korunması Kanunu kapsamında veri sorumlusu sıfatıyla hareket eder.
          </p>
          <p>
            <strong>İşlenen veriler:</strong> Kimlik ve iletişim bilgileri, kullanım / log kayıtları,
            çerez ve benzeri teknolojilerle toplanan teknik veriler; hizmetin ifası için gerekli
            diğer veriler.
          </p>
          <p>
            <strong>Amaçlar:</strong> Sözleşmenin kurulması ve ifası, müşteri desteği, güvenlik,
            iyileştirme ve analiz; açık rızanız bulunan durumlarda pazarlama iletişimi.
          </p>
          <p>
            <strong>Haklarınız:</strong> KVKK md. 11 uyarınca erişim, düzeltme, silme, itiraz vb.
            taleplerinizi yazılı veya kayıtlı kanallar üzerinden iletebilirsiniz. Bu metin özet
            niteliğindedir; güncel ve tam metin için hukuk / gizlilik ekibinize başvurun.
          </p>
        </div>
      </div>
    </div>
  );
}
