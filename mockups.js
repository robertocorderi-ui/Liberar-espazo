/* ==========================================================================
   Espazo Libre — Xerador de esquemas visuais interactivos do móbil
   ========================================================================== */

window.ESPAZO_MOCKUPS = (function () {
  function frame(title, bodyHtml, options = {}) {
    const appBarClass = options.whatsapp ? "phone-appbar whatsapp" : "phone-appbar";
    const rightAction = options.appBarRight || "";
    const bottomNav = options.bottomNav || "";
    const showAppBar = title !== null;

    return `
      <div class="phone-frame" role="region" aria-label="Exemplo visual da pantalla do móbil">
        <div class="phone-notch" aria-hidden="true"></div>
        <div class="phone-screen">
          <div class="phone-statusbar">
            <span>10:30</span>
            <span>📶 🔋 84%</span>
          </div>
          ${
            showAppBar
              ? `<div class="${appBarClass}">
                  <span>${title}</span>
                  ${rightAction}
                </div>`
              : ""
          }
          <div class="phone-body">
            ${bodyHtml}
          </div>
          ${bottomNav}
        </div>
      </div>
    `;
  }

  function tapBadge(text = "👆 Preme aquí") {
    return `<span class="tap-badge">${text}</span>`;
  }

  function render(mockupId, deviceId) {
    const isIOS = deviceId === "iphone";
    const isSamsung = deviceId === "samsung";
    const isXiaomi = deviceId === "xiaomi";

    switch (mockupId) {
      /* 1. Pantalla de inicio -> Axustes */
      case "home-settings": {
        const photosName = isIOS ? "Fotos" : deviceId === "android" ? "Google Fotos" : "Galería";
        const photosEmoji = isIOS ? "🌺" : deviceId === "android" ? "🎡" : "🖼️";
        return frame(null, `
          <div style="text-align:center;font-weight:800;font-size:13px;color:#475569;margin-top:4px;">Pantalla principal</div>
          <div class="mock-home-grid">
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#dcfce7;">📞</div>
              <span>Teléfono</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#25d366;color:#fff;">💬</div>
              <span>WhatsApp</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#fee2e2;">${photosEmoji}</div>
              <span>${photosName}</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#e0f2fe;">📷</div>
              <span>Cámara</span>
            </div>
            <button type="button" class="mock-app-icon mock-target" data-practice-msg="✅ Xenial! Esa roda dentada abre sempre os Axustes do teu móbil.">
              ${tapBadge("👆 Preme")}
              <div class="mock-icon-tile" style="background:#cbd5e1;">⚙️</div>
              <span>Axustes</span>
            </button>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#fef3c7;">🌐</div>
              <span>${isIOS ? "Safari" : "Chrome"}</span>
            </div>
          </div>
          <div style="margin-top:auto;font-size:12px;color:#475569;text-align:center;background:#e2e8f0;padding:8px;border-radius:10px;">
            Busca sempre a icona da <strong>roda dentada ⚙️</strong>
          </div>
        `);
      }

      /* 2. Dentro de Axustes -> Camiño ao almacenamento */
      case "settings-to-storage-1": {
        if (isSamsung) {
          return frame("⚙️ Axustes", `
            <div class="mock-row"><span class="mock-row-icon">📶</span><span class="mock-row-text">Conexións</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">🔊</span><span class="mock-row-text">Sons e vibración</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">☀️</span><span class="mock-row-text">Pantalla</span><span class="mock-row-chev">›</span></div>
            <button type="button" class="mock-row mock-target" data-practice-msg="✅ Moi ben! En Samsung, o almacenamento está dentro de «Coidado do dispositivo».">
              ${tapBadge()}
              <span class="mock-row-icon">🛡️</span>
              <span class="mock-row-text">
                <strong>Coidado do dispositivo</strong>
                <span class="mock-row-sub">Batería, almacenamento, memoria</span>
              </span>
              <span class="mock-row-chev">›</span>
            </button>
            <div class="mock-row"><span class="mock-row-icon">🧩</span><span class="mock-row-text">Aplicacións</span><span class="mock-row-chev">›</span></div>
          `);
        }
        if (isXiaomi) {
          return frame("⚙️ Axustes", `
            <button type="button" class="mock-row mock-target" data-practice-msg="✅ Perfecto! En Xiaomi/Redmi, o primeiro paso é «Sobre o teléfono».">
              ${tapBadge()}
              <span class="mock-row-icon">ℹ️</span>
              <span class="mock-row-text">
                <strong>Sobre o teléfono</strong>
                <span class="mock-row-sub">MIUI / HyperOS • Almacenamento</span>
              </span>
              <span class="mock-row-chev">›</span>
            </button>
            <div class="mock-row"><span class="mock-row-icon">📶</span><span class="mock-row-text">Wi-Fi</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">🔊</span><span class="mock-row-text">Son e vibración</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">🧩</span><span class="mock-row-text">Aplicacións</span><span class="mock-row-chev">›</span></div>
          `);
        }
        if (isIOS) {
          return frame("⚙️ Axustes", `
            <div class="mock-row"><span class="mock-row-icon">📶</span><span class="mock-row-text">Wi-Fi</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">🔔</span><span class="mock-row-text">Notificacións</span><span class="mock-row-chev">›</span></div>
            <button type="button" class="mock-row mock-target" data-practice-msg="✅ Moi ben! No iPhone, dentro de «Xeral» atoparás «Almacenamento do iPhone».">
              ${tapBadge()}
              <span class="mock-row-icon">⚙️</span>
              <span class="mock-row-text">
                <strong>Xeral (General)</strong>
                <span class="mock-row-sub">Información, Almacenamento</span>
              </span>
              <span class="mock-row-chev">›</span>
            </button>
            <div class="mock-row"><span class="mock-row-icon">☀️</span><span class="mock-row-text">Pantalla e brillo</span><span class="mock-row-chev">›</span></div>
          `);
        }
        return frame("⚙️ Axustes", `
          <div class="mock-row"><span class="mock-row-icon">📶</span><span class="mock-row-text">Rede e internet</span><span class="mock-row-chev">›</span></div>
          <div class="mock-row"><span class="mock-row-icon">🔋</span><span class="mock-row-text">Batería</span><span class="mock-row-chev">›</span></div>
          <button type="button" class="mock-row mock-target" data-practice-msg="✅ Exacto! Premendo en «Almacenamento» ves canto espazo che queda.">
            ${tapBadge()}
            <span class="mock-row-icon">💾</span>
            <span class="mock-row-text">
              <strong>Almacenamento</strong>
              <span class="mock-row-sub">92% usado • 4,8 GB libres</span>
            </span>
            <span class="mock-row-chev">›</span>
          </button>
          <div class="mock-row"><span class="mock-row-icon">🧩</span><span class="mock-row-text">Aplicacións</span><span class="mock-row-chev">›</span></div>
        `);
      }

      /* 3. Pantalla de Almacenamento (Antes) */
      case "storage-overview": {
        const title = isIOS ? "Almacenamento do iPhone" : "💾 Almacenamento";
        return frame(title, `
          <button type="button" class="mock-storage-card mock-target" style="text-align:left;width:100%;" data-practice-msg="✅ Aquí é onde ves o número! Fixácheste en que Vídeos e Apps son os que máis ocupan?">
            ${tapBadge("👀 Fíxate aquí")}
            <div style="font-size:13px;color:#475569;font-weight:700;">Espazo ocupado</div>
            <div style="font-size:21px;font-weight:800;color:#b91c1c;">61,5 GB de 64 GB</div>
            <div class="mock-storage-bar">
              <div class="mock-seg-videos"></div>
              <div class="mock-seg-apps"></div>
              <div class="mock-seg-other"></div>
            </div>
            <div style="font-size:12.5px;font-weight:700;color:#0f5c6e;">Quedan só 2,5 GB libres</div>
          </button>
          <div class="mock-row"><span class="mock-row-icon">🎬</span><span class="mock-row-text">Fotos e Vídeos</span><strong>26 GB</strong></div>
          <div class="mock-row"><span class="mock-row-icon">💬</span><span class="mock-row-text">WhatsApp e Apps</span><strong>19 GB</strong></div>
          <div class="mock-row"><span class="mock-row-icon">🗑️</span><span class="mock-row-text">Papeleira / Outros</span><strong>4,5 GB</strong></div>
        `);
      }

      /* 4. Pantalla de inicio -> Fotos / Galería */
      case "home-photos": {
        const appName = isIOS ? "Fotos" : deviceId === "android" ? "Google Fotos" : "Galería";
        const appIcon = isIOS ? "🌺" : deviceId === "android" ? "🎡" : "🌸";
        const tileBg = isIOS ? "#ffffff" : isSamsung ? "#fce7f3" : isXiaomi ? "#fef3c7" : "#e0f2fe";
        return frame(null, `
          <div style="text-align:center;font-weight:800;font-size:13px;color:#475569;margin-top:4px;">Pantalla principal</div>
          <div class="mock-home-grid">
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#dcfce7;">📞</div>
              <span>Teléfono</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#25d366;color:#fff;">💬</div>
              <span>WhatsApp</span>
            </div>
            <button type="button" class="mock-app-icon mock-target" data-practice-msg="✅ Moi ben! Aí é onde están todas as túas fotos e a Papeleira.">
              ${tapBadge("👆 Preme")}
              <div class="mock-icon-tile" style="background:${tileBg};border:1px solid #cbd5e1;">${appIcon}</div>
              <span>${appName}</span>
            </button>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#e2e8f0;">⚙️</div>
              <span>Axustes</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#e0f2fe;">📷</div>
              <span>Cámara</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#fef3c7;">✉️</div>
              <span>Correo</span>
            </div>
          </div>
        `);
      }

      /* 5. Atopar a Papeleira dentro de Fotos/Galería */
      case "photos-find-trash": {
        if (isSamsung) {
          return frame("🌸 Galería", `
            <div style="font-size:12px;font-weight:700;color:#475569;">Menú de Galería (tras premer ☰ abaixo á dereita):</div>
            <div class="mock-row"><span class="mock-row-icon">🎬</span><span class="mock-row-text">Vídeos</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">⭐</span><span class="mock-row-text">Favoritos</span><span class="mock-row-chev">›</span></div>
            <button type="button" class="mock-row mock-target" data-practice-msg="✅ Perfecto! En Samsung a Papeleira está dentro do menú das tres raias (☰).">
              ${tapBadge()}
              <span class="mock-row-icon">🗑️</span>
              <span class="mock-row-text">
                <strong>Papeleira (Papelera)</strong>
                <span class="mock-row-sub">48 elementos borrados</span>
              </span>
              <span class="mock-row-chev">›</span>
            </button>
          `, {
            bottomNav: `
              <div class="phone-bottom-nav">
                <span class="phone-bottom-tab">🖼️ Imaxes</span>
                <span class="phone-bottom-tab">📁 Álbums</span>
                <span class="phone-bottom-tab" style="background:#fffbeb;border-color:#d97706;color:#92400e;">☰ Menú</span>
              </div>
            `
          });
        }
        if (isXiaomi) {
          return frame("🖼️ Galería → Álbums", `
            <div class="mock-row"><span class="mock-row-icon">📷</span><span class="mock-row-text">Cámara</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">🎬</span><span class="mock-row-text">Vídeos</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">💬</span><span class="mock-row-text">WhatsApp Images</span><span class="mock-row-chev">›</span></div>
            <button type="button" class="mock-row mock-target" data-practice-msg="✅ Moi ben! En Xiaomi a papeleira chámase «Elementos eliminados» ao final de Álbums.">
              ${tapBadge()}
              <span class="mock-row-icon">🗑️</span>
              <span class="mock-row-text">
                <strong>Elementos eliminados</strong>
                <span class="mock-row-sub">Bórranse aos 30 días</span>
              </span>
              <span class="mock-row-chev">›</span>
            </button>
          `);
        }
        if (isIOS) {
          return frame("🌺 Fotos → Utilidades", `
            <div class="mock-row"><span class="mock-row-icon">🎬</span><span class="mock-row-text">Vídeos</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">🤳</span><span class="mock-row-text">Selfies</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">🔒</span><span class="mock-row-text">Oculto</span><span class="mock-row-chev">›</span></div>
            <button type="button" class="mock-row mock-target" data-practice-msg="✅ Xenial! No iPhone a papeleira está abaixo de todo en «Eliminado recentemente».">
              ${tapBadge()}
              <span class="mock-row-icon">🗑️</span>
              <span class="mock-row-text">
                <strong>Eliminado recentemente</strong>
                <span class="mock-row-sub">🔒 54 elementos</span>
              </span>
              <span class="mock-row-chev">›</span>
            </button>
          `);
        }
        return frame("🎡 Google Fotos", `
          <div class="mock-row"><span class="mock-row-icon">⭐</span><span class="mock-row-text">Favoritos</span><span class="mock-row-chev">›</span></div>
          <div class="mock-row"><span class="mock-row-icon">📁</span><span class="mock-row-text">Neste dispositivo</span><span class="mock-row-chev">›</span></div>
          <button type="button" class="mock-row mock-target" data-practice-msg="✅ Perfecto! En Google Fotos a Papeleira está dentro de Coleccións / Biblioteca.">
            ${tapBadge()}
            <span class="mock-row-icon">🗑️</span>
            <span class="mock-row-text">
              <strong>Papeleira (Papelera)</strong>
              <span class="mock-row-sub">Elementos eliminados</span>
            </span>
            <span class="mock-row-chev">›</span>
          </button>
        `, {
          bottomNav: `
            <div class="phone-bottom-nav">
              <span class="phone-bottom-tab">🖼️ Fotos</span>
              <span class="phone-bottom-tab" style="background:#fffbeb;border-color:#d97706;">📚 Coleccións</span>
              <span class="phone-bottom-tab">🔍 Buscar</span>
            </div>
          `
        });
      }

      /* 6. Baleirar a Papeleira */
      case "photos-empty-trash": {
        const btnText = isIOS ? "Eliminar todo" : "Baleirar papeleira";
        return frame("🗑️ Papeleira", `
          <div style="font-size:12px;color:#475569;background:#e2e8f0;padding:7px 10px;border-radius:8px;">
            Aquí só hai fotos e vídeos que xa tiraras antes ao lixo.
          </div>
          <div class="mock-media-grid">
            <div class="mock-media-item">📷<br>Borrosa</div>
            <div class="mock-media-item video">🎬<br>02:15</div>
            <div class="mock-media-item">📷<br>Repetida</div>
            <div class="mock-media-item video">🎬<br>01:40</div>
            <div class="mock-media-item">📷<br>Capt.</div>
            <div class="mock-media-item">📷<br>Vella</div>
          </div>
          <div style="margin-top:auto;padding-top:10px;">
            <button type="button" class="mock-btn mock-target" style="width:100%;" data-practice-msg="✅ Bravo! Ao premer en «${btnText}» e confirmar, ese espazo queda libre ao instante.">
              ${tapBadge("👆 Preme aquí")}
              🗑️ ${btnText}
            </button>
          </div>
        `);
      }

      /* 7. WhatsApp -> Axustes */
      case "whatsapp-settings": {
        if (isIOS) {
          return frame("WhatsApp", `
            <div class="mock-row"><span class="mock-row-icon">👨‍👩‍👧‍👦</span><span class="mock-row-text"><strong>Familia</strong><span class="mock-row-sub">Bos días a todos! ☀️</span></span></div>
            <div class="mock-row"><span class="mock-row-icon">☕</span><span class="mock-row-text"><strong>Amigas do café</strong><span class="mock-row-sub">🎬 Vídeo (12 MB)</span></span></div>
            <div class="mock-row"><span class="mock-row-icon">🏫</span><span class="mock-row-text"><strong>Curso Informática</strong><span class="mock-row-sub">Vémonos o martes!</span></span></div>
          `, {
            whatsapp: true,
            bottomNav: `
              <div class="phone-bottom-nav">
                <span class="phone-bottom-tab">💬 Chats</span>
                <span class="phone-bottom-tab">📞 Chamadas</span>
                <button type="button" class="phone-bottom-tab mock-target" data-practice-msg="✅ Moi ben! En iPhone os Axustes de WhatsApp están sempre abaixo á dereita.">
                  ${tapBadge("👆 Aquí")}
                  <span>⚙️ Axustes</span>
                </button>
              </div>
            `
          });
        }
        return frame("WhatsApp", `
          <div style="background:#ffffff;border:1.5px solid #cbd5e1;border-radius:12px;padding:8px;margin-left:auto;width:72%;box-shadow:0 4px 12px rgba(0,0,0,0.12);">
            <div style="padding:6px 8px;font-size:13px;color:#475569;">Novo grupo</div>
            <div style="padding:6px 8px;font-size:13px;color:#475569;">Mensaxes destacadas</div>
            <button type="button" class="mock-row mock-target" style="padding:8px 10px;" data-practice-msg="✅ Exacto! Primeiro os tres puntiños (⋮) arriba á dereita, e logo «Axustes».">
              ${tapBadge("👆 2º")}
              <strong>⚙️ Axustes (Ajustes)</strong>
            </button>
          </div>
          <div class="mock-row" style="opacity:0.65;"><span class="mock-row-icon">👨‍👩‍👧‍👦</span><span class="mock-row-text"><strong>Familia</strong><span class="mock-row-sub">Bos días! ☀️</span></span></div>
          <div class="mock-row" style="opacity:0.65;"><span class="mock-row-icon">☕</span><span class="mock-row-text"><strong>Amigas do café</strong><span class="mock-row-sub">🎬 Vídeo</span></span></div>
        `, {
          whatsapp: true,
          appBarRight: `<span style="background:#f59e0b;color:#fff;padding:2px 8px;border-radius:8px;font-size:14px;">1º ⋮</span>`
        });
      }

      /* 8. WhatsApp -> Almacenamento e datos -> Xestionar almacenamento */
      case "whatsapp-storage-menu": {
        return frame("← Axustes de WhatsApp", `
          <div class="mock-row"><span class="mock-row-icon">🔑</span><span class="mock-row-text">Conta</span><span class="mock-row-chev">›</span></div>
          <div class="mock-row"><span class="mock-row-icon">💬</span><span class="mock-row-text">Chats</span><span class="mock-row-chev">›</span></div>
          <div class="mock-row"><span class="mock-row-icon">🔔</span><span class="mock-row-text">Notificacións</span><span class="mock-row-chev">›</span></div>
          <button type="button" class="mock-row mock-target" data-practice-msg="✅ Xenial! Dentro de «Almacenamento e datos» preme logo en «Xestionar almacenamento».">
            ${tapBadge()}
            <span class="mock-row-icon">💾</span>
            <span class="mock-row-text">
              <strong>Almacenamento e datos</strong>
              <span class="mock-row-sub">→ Xestionar almacenamento</span>
            </span>
            <span class="mock-row-chev">›</span>
          </button>
        `, { whatsapp: true });
      }

      /* 9. WhatsApp -> Reenviados moitas veces / Máis de 5 MB */
      case "whatsapp-review-blocks": {
        return frame("← Xestionar almacenamento", `
          <div class="mock-storage-card">
            <div style="font-size:12px;color:#475569;font-weight:700;">Espazo que ocupa WhatsApp</div>
            <div style="font-size:18px;font-weight:800;color:#075e54;">8,4 GB usados</div>
          </div>
          <div style="font-size:12px;font-weight:700;color:#475569;margin-top:2px;">Revisar e eliminar elementos:</div>
          <button type="button" class="mock-row mock-target" data-practice-msg="✅ Fantástico! Aquí están os vídeos de «Bos días» e cadeas que che reenviaron de grupos.">
            ${tapBadge("👆 Comeza aquí")}
            <span class="mock-row-icon">⏩</span>
            <span class="mock-row-text">
              <strong>Reenviados moitas veces</strong>
              <span class="mock-row-sub">Vídeos e imaxes de cadeas</span>
            </span>
            <strong>1,8 GB ›</strong>
          </button>
          <div class="mock-row">
            <span class="mock-row-icon">🐘</span>
            <span class="mock-row-text">
              <strong>Máis de 5 MB</strong>
              <span class="mock-row-sub">Os vídeos máis pesados</span>
            </span>
            <strong>3,4 GB ›</strong>
          </div>
        `, { whatsapp: true });
      }

      /* 10. WhatsApp -> Seleccionar e premer na Papeleira */
      case "whatsapp-delete-items": {
        return frame("← Reenviados (3 marcados)", `
          <div style="font-size:12px;color:#475569;">Marca só o que NON queiras gardar (co visto ✓):</div>
          <div class="mock-media-grid">
            <div class="mock-media-item video selected"><span class="mock-check-dot">✓</span>🎬<br>Bos días<br>14 MB</div>
            <div class="mock-media-item video selected"><span class="mock-check-dot">✓</span>🎬<br>Chiste<br>22 MB</div>
            <div class="mock-media-item" style="background:#dcfce7;color:#14532d;">👨‍👩‍👧<br>Familia<br>(Deixar)</div>
            <div class="mock-media-item video selected"><span class="mock-check-dot">✓</span>🎬<br>Música<br>18 MB</div>
            <div class="mock-media-item">🌹<br>Foto<br>2 MB</div>
            <div class="mock-media-item">☕<br>Café<br>3 MB</div>
          </div>
          <div style="margin-top:auto;padding-top:10px;">
            <button type="button" class="mock-btn mock-target" style="width:100%;" data-practice-msg="✅ Moi ben! Premendo na icona da papeleira (🗑️) borras só os marcados con ✓.">
              ${tapBadge("👆 Para borrar")}
              🗑️ Eliminar os 3 marcados
            </button>
          </div>
        `, { whatsapp: true });
      }

      /* 11. Galería -> Álbum Vídeos */
      case "gallery-videos-list": {
        return frame("📁 Álbums de Fotos", `
          <div class="mock-row"><span class="mock-row-icon">📷</span><span class="mock-row-text">Cámara (todas as fotos)</span><span class="mock-row-chev">›</span></div>
          <button type="button" class="mock-row mock-target" data-practice-msg="✅ Exacto! Entrando en «Vídeos» vas directo ao que máis espazo ocupa.">
            ${tapBadge()}
            <span class="mock-row-icon">🎬</span>
            <span class="mock-row-text">
              <strong>Vídeos</strong>
              <span class="mock-row-sub">1 vídeo = ata 100 fotos!</span>
            </span>
            <span class="mock-row-chev">›</span>
          </button>
          <div class="mock-row"><span class="mock-row-icon">⭐</span><span class="mock-row-text">Favoritos</span><span class="mock-row-chev">›</span></div>
          <div class="mock-row"><span class="mock-row-icon">📱</span><span class="mock-row-text">Capturas de pantalla</span><span class="mock-row-chev">›</span></div>
        `);
      }

      /* 12. Borrar un vídeo concreto */
      case "gallery-delete-video": {
        return frame("🎬 Vídeo (04:32 min)", `
          <div style="background:#1e293b;color:#f8fafc;border-radius:14px;height:175px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;padding:12px;">
            <span style="font-size:38px;">🎥</span>
            <strong style="font-size:14px;">Vídeo gravado no peto</strong>
            <span style="font-size:12px;color:#cbd5e1;">Duración: 4 min 32 seg • 280 MB</span>
          </div>
          <div style="font-size:12px;color:#475569;text-align:center;">Se non o queres gardar, preme na papeleira de abaixo:</div>
          <div class="phone-bottom-nav" style="margin-top:auto;border-radius:12px;border:1px solid #dce3ec;">
            <span class="phone-bottom-tab">📤 Compartir</span>
            <span class="phone-bottom-tab">❤️ Favorito</span>
            <button type="button" class="phone-bottom-tab mock-target" data-practice-msg="✅ Moi ben! O cubo do lixo (🗑️) sempre serve para eliminar o vídeo que estás vendo.">
              ${tapBadge("👆 Preme")}
              <span>🗑️ Eliminar</span>
            </button>
          </div>
        `);
      }

      /* 13. Pantalla de inicio -> Ficheiros */
      case "home-files": {
        const appName = isSamsung
          ? "Os meus ficheiros"
          : isXiaomi
          ? "Xestor de ficheiros"
          : isIOS
          ? "Ficheiros"
          : "Files";
        const tileBg = isIOS ? "#dbeafe" : "#fef08a";
        return frame(null, `
          <div style="text-align:center;font-weight:800;font-size:13px;color:#475569;margin-top:4px;">Busca a icona da carpeta</div>
          <div class="mock-home-grid">
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#dcfce7;">📞</div>
              <span>Teléfono</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#e2e8f0;">⚙️</div>
              <span>Axustes</span>
            </div>
            <button type="button" class="mock-app-icon mock-target" data-practice-msg="✅ Moi ben! Esa carpeta abre os teus documentos e Descargas.">
              ${tapBadge("👆 Preme")}
              <div class="mock-icon-tile" style="background:${tileBg};">📁</div>
              <span>${appName}</span>
            </button>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#fee2e2;">📧</div>
              <span>Correo</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#e0f2fe;">🌐</div>
              <span>Internet</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#25d366;color:#fff;">💬</div>
              <span>WhatsApp</span>
            </div>
          </div>
        `);
      }

      /* 14. Carpeta de Descargas */
      case "files-downloads": {
        return frame("📂 Descargas", `
          <div class="mock-row" style="background:#e9f7ef;border-color:#86efac;">
            <span class="mock-row-icon">🩺</span>
            <span class="mock-row-text">
              <strong>Cita_Medica.pdf</strong>
              <span class="mock-row-sub" style="color:#166534;">Importante → DEIXAR</span>
            </span>
          </div>
          <button type="button" class="mock-row mock-target" data-practice-msg="✅ Xenial! Folletos vellos e documentos duplicados pódense borrar sen medo.">
            ${tapBadge("👆 Borrar vello")}
            <span class="mock-row-icon">📄</span>
            <span class="mock-row-text">
              <strong>Folleto_Supermercado_2024.pdf</strong>
              <span class="mock-row-sub">18 MB • Xa non serve</span>
            </span>
            <span>🗑️</span>
          </button>
          <div class="mock-row">
            <span class="mock-row-icon">📄</span>
            <span class="mock-row-text">
              <strong>Menu_Restaurante (2).pdf</strong>
              <span class="mock-row-sub">Duplicado • 9 MB</span>
            </span>
            <span>🗑️</span>
          </div>
        `);
      }

      /* 15. Identificar unha app que non se usa */
      case "home-unused-app": {
        return frame(null, `
          <div style="font-size:12px;font-weight:700;color:#475569;text-align:center;">
            Deixa as esenciais (✅) e busca algunha que non uses:
          </div>
          <div class="mock-home-grid">
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#dcfce7;">📞</div>
              <span>Teléfono ✅</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#25d366;color:#fff;">💬</div>
              <span>WhatsApp ✅</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#e2e8f0;">⚙️</div>
              <span>Axustes ✅</span>
            </div>
            <button type="button" class="mock-app-icon mock-target" data-practice-msg="✅ Exacto! Un xogo ou tenda que non abres dende hai meses pódese desinstalar con seguridade.">
              ${tapBadge("👆 Exemplo")}
              <div class="mock-icon-tile" style="background:#fde68a;">🎲</div>
              <span>Xogo vello</span>
            </button>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#e0f2fe;">📷</div>
              <span>Cámara ✅</span>
            </div>
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#fce7f3;">🛍️</div>
              <span>Tenda vella</span>
            </div>
          </div>
        `);
      }

      /* 16. Menú de manter premido -> Desinstalar / Eliminar app */
      case "uninstall-app-menu": {
        const actionLabel = isIOS ? "Eliminar app" : "Desinstalar";
        return frame(null, `
          <div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding-top:16px;">
            <div class="mock-app-icon">
              <div class="mock-icon-tile" style="background:#fde68a;transform:scale(1.08);">🎲</div>
              <span>Xogo vello</span>
            </div>
            <div style="font-size:12px;color:#475569;font-weight:700;">Ao manter o dedo 2 segundos sae este menú:</div>
            <div style="width:88%;background:#ffffff;border:2px solid #cbd5e1;border-radius:14px;padding:8px;display:flex;flex-direction:column;gap:6px;box-shadow:0 8px 20px rgba(0,0,0,0.14);">
              <div style="padding:7px 10px;font-size:13px;color:#475569;">ℹ️ Información da app</div>
              <button type="button" class="mock-row mock-target" style="color:#b91c1c;" data-practice-msg="✅ Moi ben! Despois só tes que confirmar en «Aceptar / Eliminar» e listo.">
                ${tapBadge("👆 Preme aquí")}
                <span class="mock-row-icon">🗑️</span>
                <strong style="color:#b91c1c;">${actionLabel}</strong>
              </button>
            </div>
          </div>
        `);
      }

      /* 17. Escoller app para limpar caché / Safari */
      case "cache-select-app": {
        if (isIOS) {
          return frame("⚙️ Axustes → Apps", `
            <div class="mock-row"><span class="mock-row-icon">📷</span><span class="mock-row-text">Cámara</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">📧</span><span class="mock-row-text">Mail</span><span class="mock-row-chev">›</span></div>
            <button type="button" class="mock-row mock-target" data-practice-msg="✅ Perfecto! Safari é o navegador de internet do iPhone.">
              ${tapBadge()}
              <span class="mock-row-icon">🧭</span>
              <span class="mock-row-text">
                <strong>Safari</strong>
                <span class="mock-row-sub">Navegador de internet</span>
              </span>
              <span class="mock-row-chev">›</span>
            </button>
            <div class="mock-row"><span class="mock-row-icon">📞</span><span class="mock-row-text">Teléfono</span><span class="mock-row-chev">›</span></div>
          `);
        }
        return frame("⚙️ Aplicacións", `
          <div style="font-size:12px;color:#475569;">Apps que acumulan moita caché (podes limpar varias):</div>
          <button type="button" class="mock-row mock-target" data-practice-msg="✅ Moi ben! Agora dentro desta app entra en «Almacenamento» para ver o botón da caché.">
            ${tapBadge("👆 Exemplo")}
            <span class="mock-row-icon">🌐</span>
            <span class="mock-row-text">
              <strong>Chrome</strong>
              <span class="mock-row-sub">680 MB (moita caché)</span>
            </span>
            <span class="mock-row-chev">›</span>
          </button>
          <div class="mock-row">
            <span class="mock-row-icon">📘</span>
            <span class="mock-row-text"><strong>Facebook</strong><span class="mock-row-sub">920 MB</span></span>
            <span class="mock-row-chev">›</span>
          </div>
          <div class="mock-row">
            <span class="mock-row-icon">▶️</span>
            <span class="mock-row-text"><strong>YouTube</strong><span class="mock-row-sub">540 MB</span></span>
            <span class="mock-row-chev">›</span>
          </div>
        `);
      }

      /* 18. Botón SÓ Borrar caché (Android) ou Borrar historial (iPhone) */
      case "cache-clear-button": {
        if (isIOS) {
          return frame("← Safari", `
            <div class="mock-row"><span class="mock-row-icon">🔍</span><span class="mock-row-text">Buscador</span><span class="mock-row-chev">›</span></div>
            <div class="mock-row"><span class="mock-row-icon">📑</span><span class="mock-row-text">Pestanas</span><span class="mock-row-chev">›</span></div>
            <button type="button" class="mock-row mock-target" style="color:#1d4ed8;" data-practice-msg="✅ Moi ben! Así limpas o «po dixital» de internet no iPhone con total seguridade.">
              ${tapBadge("👆 Preme aquí")}
              <strong style="color:#1d4ed8;">Borrar historial e datos de sitios web</strong>
            </button>
            <div style="font-size:12px;color:#166534;background:#e9f7ef;padding:8px 10px;border-radius:10px;margin-top:auto;">
              🛡️ As túas fotos, contactos e WhatsApp non se tocan.
            </div>
          `);
        }
        return frame("← Almacenamento (Chrome)", `
          <div class="mock-row"><span class="mock-row-icon">📦</span><span class="mock-row-text">Aplicación</span><strong>180 MB</strong></div>
          <div class="mock-row"><span class="mock-row-icon">👤</span><span class="mock-row-text">Datos de usuario</span><strong>95 MB</strong></div>
          <div class="mock-row" style="background:#fffbeb;border-color:#f59e0b;">
            <span class="mock-row-icon">🧹</span>
            <span class="mock-row-text"><strong>Caché (po dixital)</strong></span>
            <strong>410 MB</strong>
          </div>
          <div class="mock-action-row">
            <div class="mock-btn mock-btn-danger-no" aria-label="Non premer en Borrar datos">
              Borrar datos
              <span class="mock-dont-badge">❌ NON premer</span>
            </div>
            <button type="button" class="mock-btn mock-btn-safe-yes mock-target" data-practice-msg="✅ EXCELENTE! Sempre en «Borrar caché» (e nunca en «Borrar datos»).">
              ${tapBadge("👆 SÓ aquí")}
              Borrar caché
              <span style="display:block;font-size:10.5px;color:#166534;margin-top:3px;">✅ Seguro</span>
            </button>
          </div>
        `);
      }

      /* 19. Pantalla final de Almacenamento (Despois) */
      case "storage-after": {
        return frame("💾 Almacenamento", `
          <button type="button" class="mock-storage-card mock-target" style="text-align:left;width:100%;" data-practice-msg="🎉 Parabéns! Xa tes moito máis espazo libre no teu teléfono!">
            ${tapBadge("🎉 Moi ben!")}
            <div style="font-size:13px;color:#166534;font-weight:700;">Móbil máis lixeiro!</div>
            <div style="font-size:21px;font-weight:800;color:#15803d;">46,2 GB de 64 GB</div>
            <div class="mock-storage-bar">
              <div class="mock-seg-videos" style="width:28%;"></div>
              <div class="mock-seg-apps" style="width:22%;"></div>
              <div class="mock-seg-other" style="width:12%;"></div>
              <div class="mock-seg-free"></div>
            </div>
            <div style="font-size:13px;font-weight:800;color:#15803d;">Agora tes 17,8 GB libres! ✨</div>
          </button>
          <div style="background:#e9f7ef;border:1.5px solid #228252;color:#114b2d;padding:12px;border-radius:12px;font-size:13px;font-weight:700;text-align:center;margin-top:8px;">
            ✅ O teu móbil irá máis rápido e volverá deixarche sacar fotos e recibir mensaxes.
          </div>
        `);
      }

      default:
        return frame("📱 Exemplo", `<p>Sigue as instrucións da esquerda con calma.</p>`);
    }
  }

  return { render };
})();
