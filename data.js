/* ==========================================================================
   Espazo Libre — Contidos en galego adaptados por tipo de teléfono
   ========================================================================== */

window.ESPAZO_DATA = (function () {
  const DEVICES = {
    samsung: {
      id: "samsung",
      name: "Samsung (Galaxy)",
      shortName: "Samsung",
      photosApp: "Galería",
      filesApp: "Os meus ficheiros (Mis archivos)",
      settingsPathStorage: "Coidado do dispositivo → Almacenamento",
      isIOS: false
    },
    xiaomi: {
      id: "xiaomi",
      name: "Xiaomi / Redmi / POCO",
      shortName: "Xiaomi / Redmi",
      photosApp: "Galería",
      filesApp: "Xestor de ficheiros (Gestor de archivos)",
      settingsPathStorage: "Sobre o teléfono → Almacenamento",
      isIOS: false
    },
    android: {
      id: "android",
      name: "Outro Android",
      shortName: "Android",
      photosApp: "Google Fotos",
      filesApp: "Files / Ficheiros",
      settingsPathStorage: "Almacenamento",
      isIOS: false
    },
    iphone: {
      id: "iphone",
      name: "iPhone (Apple)",
      shortName: "iPhone",
      photosApp: "Fotos",
      filesApp: "Ficheiros (Archivos)",
      settingsPathStorage: "Xeral → Almacenamento do iPhone",
      isIOS: true
    }
  };

  /**
   * Helper que devolve o texto segundo o dispositivo escollido.
   * Permite definir `all` ou overrides específicos por dispositivo.
   */
  function pick(deviceId, map) {
    if (typeof map === "string" || Array.isArray(map)) return map;
    if (map[deviceId] !== undefined) return map[deviceId];
    if (deviceId !== "iphone" && map.androidAll !== undefined) return map.androidAll;
    return map.default;
  }

  /**
   * 7 Misións ordenadas da máis segura e sinxela á máis completa.
   */
  const MISSIONS = [
    {
      id: "check-storage",
      number: 1,
      icon: "📊",
      title: "Mirar canto espazo libre tes agora",
      impact: "Paso inicial • 2 min",
      impactLevel: "medium",
      shortDesc: "Antes de borrar nada, imos ver canto espazo ten libre o teu móbil para notar logo a mellora.",
      steps: [
        {
          title: "Abre a aplicación de Axustes",
          description: "Busca na pantalla do teu móbil a icona dunha roda dentada. Adoita chamarse Axustes (ou Ajustes / Configuración).",
          bullets: {
            samsung: [
              "Desliza a pantalla se non a ves á primeira.",
              "Preme na icona gris ou azul da roda dentada: Axustes (Ajustes)."
            ],
            xiaomi: [
              "Busca a icona da roda dentada na pantalla principal.",
              "Preme en Axustes (Ajustes)."
            ],
            android: [
              "Busca a icona da roda dentada na túa pantalla.",
              "Preme en Axustes (Ajustes ou Configuración)."
            ],
            iphone: [
              "Busca a icona gris con rodas dentadas na pantalla de inicio.",
              "Preme en Axustes (Ajustes)."
            ]
          },
          safe: "Abrir Axustes só serve para mirar información do teléfono. Non cambia nin borra nada.",
          tip: "Se non atopas a roda dentada, tamén podes baixar o dedo dende o bordo superior da pantalla e premer na rodiña da esquina.",
          mockup: "home-settings"
        },
        {
          title: {
            samsung: "Entra en «Coidado do dispositivo»",
            xiaomi: "Entra en «Sobre o teléfono»",
            android: "Busca e preme en «Almacenamento»",
            iphone: "Entra en «Xeral»"
          },
          description: {
            samsung: "Baixa amodiño pola lista ata atopar a opción Coidado do dispositivo (ou Mantemento do dispositivo) e preme nela.",
            xiaomi: "Normalmente está moi arriba de todo na lista. Preme na primeira opción: Sobre o teléfono (Acerca del teléfono).",
            android: "Desliza o dedo cara arriba para baixar pola lista ata ver Almacenamento (Almacenamiento) e preme aí.",
            iphone: "Baixa un pouquiño pola lista ata atopar a icona gris que pon Xeral (General) e preme nela."
          },
          safe: "Se premes noutra liña sen querer, só tes que premer a frecha de volver atrás e probar outra vez.",
          mockup: "settings-to-storage-1"
        },
        {
          title: "Mira e anota o teu espazo libre",
          description: {
            samsung: "Agora preme en Almacenamento (Almacenamiento). Verás unha barra de cores que indica canto está ocupado e cantos GB quedan libres.",
            xiaomi: "Preme no cadro grande que pon Almacenamento (Almacenamiento). Verás canto espazo está cheo e canto queda dispoñible.",
            android: "Aquí verás a barra co espazo usado e o espazo libre (en GB). Por exemplo: «58 GB usados de 64 GB».",
            iphone: "Preme en Almacenamento do iPhone (Almacenamiento del iPhone). Arriba verás a barra de cores co espazo usado e o libre."
          },
          bullets: [
            "Fíxate no número de GB (xigas) libres ou usados.",
            "Se queres, anótao abaixo para comparar cando rematemos a limpeza."
          ],
          safe: "Non te preocupes se a barra está case chea: para iso estamos aquí! En poucos minutos imos baixar ese número.",
          storageInline: "before",
          mockup: "storage-overview"
        }
      ]
    },

    {
      id: "empty-trash",
      number: 2,
      icon: "🗑️",
      title: "Baleirar a Papeleira de fotos",
      impact: "Moi seguro • Espazo rápido",
      impactLevel: "high",
      shortDesc: "As fotos que xa borrases antes seguen ocupando espazo durante 30 días. Imos baleirar esa papeleira!",
      steps: [
        {
          title: {
            samsung: "Abre a aplicación «Galería»",
            xiaomi: "Abre a aplicación «Galería»",
            android: "Abre «Google Fotos» (ou a túa Galería)",
            iphone: "Abre a aplicación «Fotos»"
          },
          description: {
            samsung: "Volve á pantalla principal do móbil e preme na icona rosa/vermella cunha flor branca chamada Galería.",
            xiaomi: "Volve á pantalla principal e preme na icona de cores cunhas montañas chamada Galería.",
            android: "Volve á pantalla principal e preme na icona do muíño de cores (Google Fotos) ou na túa Galería.",
            iphone: "Volve á pantalla principal e preme na icona branca cunha flor de cores chamada Fotos."
          },
          safe: "Nesta misión só imos tocar a Papeleira, onde están as fotos que ti xa decidises borrar antes.",
          mockup: "home-photos"
        },
        {
          title: {
            samsung: "Abre o menú (tres raias ☰) e entra na «Papeleira»",
            xiaomi: "Vai a «Álbums» e entra en «Elementos eliminados»",
            android: "Entra en «Coleccións / Biblioteca» e logo en «Papeleira»",
            iphone: "Baixa ata abaixo de todo e entra en «Eliminado recentemente»"
          },
          description: {
            samsung: "Na parte de abaixo á dereita verás tres raias horizontais (☰ Menú). Preme aí e despois preme na icona do cubo do lixo: Papeleira (Papelera).",
            xiaomi: "Arriba preme na pestana Álbums (Álbumes). Despois baixa ata o final de todo e preme en Elementos eliminados (Papelera).",
            android: "Na parte inferior preme en Coleccións ou Biblioteca. Verás un botón co cubo do lixo que pon Papeleira (Papelera). Preme nel.",
            iphone: "Baixa pola pantalla ata a sección «Utilidades» (ou preme na pestana Álbums abaixo) e toca en Eliminado recentemente (Eliminado)."
          },
          safe: "As túas fotos boas NON están aquí. Aquí só hai cousas que xa tiraras ao lixo nos últimos 30 días.",
          tip: "No iPhone pode pedirche o código ou a pegada para abrir a papeleira: é normal, é por seguridade.",
          mockup: "photos-find-trash"
        },
        {
          title: "Baleira a Papeleira para recuperar o espazo",
          description: {
            samsung: "Preme nos tres puntiños (⋮) arriba á dereita, escolle Baleirar (Vaciar) e confirma premendo de novo en Baleirar.",
            xiaomi: "Preme no botón de abaixo que pon Baleirar papeleira (Vaciar papelera) e confirma en Eliminar.",
            android: "Preme nos tres puntiños (⋮) arriba á dereita ou no botón Baleirar papeleira e confirma en Eliminar definitivamente.",
            iphone: "Preme en Seleccionar (arriba á dereita), logo abaixo en Eliminar todo (ou nos tres puntiños ⋯ → Eliminar todo) e confirma."
          },
          bullets: [
            "Se a papeleira xa estaba baleira, xenial! Podes pasar directamente á seguinte misión.",
            "Se tiña fotos e vídeos vellos, ao baleirala liberarás espazo ao instante."
          ],
          warning: "Unha vez baleirada a papeleira, esas fotos xa non se poden recuperar. Se ves algunha foto aí que borrases por erro, prémea primeiro e dálle a «Restaurar».",
          safe: "Todas as fotos da túa galería normal seguen intactas e a salvo.",
          mockup: "photos-empty-trash"
        }
      ]
    },

    {
      id: "whatsapp-clean",
      number: 3,
      icon: "💬",
      title: "Limpar vídeos e fotos de WhatsApp",
      impact: "A que MÁIS espazo libera!",
      impactLevel: "high",
      shortDesc: "Os grupos de WhatsApp enchemos o móbil de vídeos de «Bos días» e reenviados. WhatsApp ten unha ferramenta segura para limpalos.",
      steps: [
        {
          title: "Abre WhatsApp e vai aos seus Axustes",
          description: {
            androidAll: "Abre a aplicación verde de WhatsApp. Arriba á dereita verás tres puntiños verticais (⋮). Prémeos e escolle Axustes (Ajustes).",
            iphone: "Abre a aplicación verde de WhatsApp. Na esquina de abaixo á dereita verás unha roda dentada que pon Configuración (ou Axustes). Prémea."
          },
          safe: "Non imos borrar ningunha conversa nin ningún contacto. Os teus grupos e chats seguirán igual.",
          mockup: "whatsapp-settings"
        },
        {
          title: "Entra en «Almacenamento e datos» → «Xestionar almacenamento»",
          description: "Baixa un pouco pola lista de opcións ata atopar Almacenamento e datos (Almacenamiento y datos). Dentro, preme na primeira opción de arriba: Xestionar almacenamento (Administrar almacenamiento).",
          bullets: [
            "Primeiro preme en Almacenamento e datos.",
            "Logo preme en Xestionar almacenamento (verás cantos GB ocupa WhatsApp)."
          ],
          tip: "Esta ferramenta é fantástica porque WhatsApp sepárache automaticamente os vídeos que máis pesan!",
          mockup: "whatsapp-storage-menu"
        },
        {
          title: "Revisa «Reenviados moitas veces» e «Máis de 5 MB»",
          description: "Verás dous bloques moi útiles: «Reenviados moitas veces» (chistes, vídeos de bos días, cadeas) e «Máis de 5 MB» (os vídeos máis pesados). Preme primeiro en Reenviados moitas veces.",
          bullets: [
            "Preme en «Reenviados moitas veces» para ver os vídeos que che mandaron de grupos.",
            "Cando remates con ese bloque, repite o mesmo en «Máis de 5 MB»."
          ],
          safe: "Aínda non borras nada ao entrar aquí: primeiro vas ver as miniaturas para escoller con calma.",
          mockup: "whatsapp-review-blocks"
        },
        {
          title: "Selecciona os vídeos que non queiras e préme na Papeleira",
          description: {
            androidAll: "Mantén o dedo premido un segundo sobre un vídeo ata que apareza un visto (✓). Logo toca nos demais vídeos que queiras quitar e preme no cubo do lixo (🗑️) arriba á dereita.",
            iphone: "Preme en «Seleccionar» arriba á dereita. Toca nos vídeos que non queiras gardar (aparecerá un visto ✓) e logo preme no cubo do lixo (🗑️) abaixo á dereita."
          },
          bullets: [
            "Deixa sen marcar as fotos ou vídeos da familia que queiras conservar.",
            "Cando o móbil pregunte «Eliminar elementos?», preme en Eliminar."
          ],
          warning: "Mira ben cada miniatura antes de marcala: se é un vídeo dos teus netos ou unha foto importante, NON a marques.",
          tip: "Se queres borrar todos os reenviados de golpe, só marca «Seleccionar todo» se revisaches que non hai nada persoal.",
          mockup: "whatsapp-delete-items"
        }
      ]
    },

    {
      id: "gallery-videos",
      number: 4,
      icon: "🎬",
      title: "Borrar vídeos longos e fotos repetidas",
      impact: "Libera moito espazo",
      impactLevel: "high",
      shortDesc: "Un só vídeo pode ocupar coma 100 fotos. Imos mirar primeiro os vídeos grandes e as fotos que saíron movidas.",
      steps: [
        {
          title: {
            samsung: "Abre «Galería» e entra no álbum «Vídeos»",
            xiaomi: "Abre «Galería» → «Álbums» → «Vídeos»",
            android: "Abre «Google Fotos» → «Buscar» (lupa) → «Vídeos»",
            iphone: "Abre «Fotos» e baixa ata «Tipos de contido» → «Vídeos»"
          },
          description: {
            samsung: "En Galería, preme na pestana Álbums (abaixo) e toca no cadro de Vídeos. Así ves só os vídeos, que son os que máis espazo ocupan.",
            xiaomi: "En Galería, preme en Álbums (arriba) e toca no álbum Vídeos. Cada vídeo amosa abaixo canto dura (por exemplo 03:20).",
            android: "En Google Fotos, toca na lupa (Buscar) ou en Coleccións e escolle Vídeos. Así ves xuntos todos os vídeos que pesan moito.",
            iphone: "En Fotos, baixa pola pantalla ata a sección «Tipos de contido» (Tipos de contenido) e toca en Vídeos."
          },
          tip: "Fíxate na duración que aparece na esquina do vídeo: canto máis dura, máis espazo ocupa!",
          safe: "Ver a lista de vídeos non borra nada. Podes abrir calquera vídeo cun toque para lembrar cal é.",
          mockup: "gallery-videos-list"
        },
        {
          title: "Borra os vídeos que non precises (gravados sen querer, probas...)",
          description: "Busca vídeos gravados por erro no peto, vídeos moi longos que xa non queiras ver ou probas. Abre o vídeo e preme na icona do cubo do lixo (🗑️ Eliminar).",
          bullets: [
            "Non fai falta borrar todo! Quitar só 3 ou 4 vídeos longos xa libera moito espazo.",
            "Cando remates cos vídeos, bota unha ollada rápida ás fotos borrosas ou repetidas (cando tiramos 5 fotos iguais seguidas)."
          ],
          warning: "Tómate o teu tempo: se tes dúbida con algún vídeo ou foto, déixao gardado. Sempre mellor conservalo!",
          mockup: "gallery-delete-video"
        },
        {
          title: "Lembra: baleira a papeleira outra vez se borraches vídeos",
          description: "Igual ca na Misión 2, os vídeos que acabas de borrar foron á Papeleira. Se queres notar o espazo libre hoxe mesmo, volve á Papeleira e baléiraa.",
          safe: "Se prefires esperar uns días por se te arrepintes, non pasa nada: aos 30 días o móbil baléiraa só.",
          mockup: "photos-empty-trash"
        }
      ]
    },

    {
      id: "downloads-clean",
      number: 5,
      icon: "📂",
      title: "Revisar a carpeta de Descargas",
      impact: "Fácil e ordenado",
      impactLevel: "medium",
      shortDesc: "Cando baixamos menús, folletos ou documentos de internet, quedan acumulados na carpeta de Descargas.",
      steps: [
        {
          title: {
            samsung: "Abre a aplicación «Os meus ficheiros»",
            xiaomi: "Abre a aplicación «Xestor de ficheiros»",
            android: "Abre a aplicación «Files» (ou Ficheiros)",
            iphone: "Abre a aplicación azul «Ficheiros» (Archivos)"
          },
          description: {
            samsung: "Busca a icona amarela/laranxa cunha carpeta chamada Os meus ficheiros (Mis archivos) e ábrea.",
            xiaomi: "Busca a icona amarela dunha carpeta chamada Xestor de ficheiros (Gestor de archivos) e ábrea.",
            android: "Busca a icona dunha carpeta de cores chamada Files (ou Ficheiros / Archivos) e ábrea.",
            iphone: "Busca a icona branca cunha carpeta azul chamada Ficheiros (Archivos) e ábrea."
          },
          safe: "Aquí só están documentos (PDFs, imaxes descargadas). Non toca os teus contactos nin as túas aplicacións.",
          mockup: "home-files"
        },
        {
          title: "Entra en «Descargas» e borra só os papeis vellos",
          description: {
            androidAll: "Toca na opción Descargas (ou Download). Verás documentos que baixaches de internet ou do correo. Mantén premido un ficheiro vello que xa non sirva (folletos, horarios vellos) e preme en Eliminar (🗑️).",
            iphone: "Preme en Explorar (abaixo á dereita), entra en No meu iPhone (ou iCloud Drive) e toca na carpeta Descargas. Mantén premido un ficheiro que non precises e preme Eliminar."
          },
          bullets: [
            "Borra folletos, menús de restaurantes antigos ou PDFs duplicados (os que acaban en (1), (2)...).",
            "Deixa tranquilos os informes médicos, receitas, facturas ou entradas vixentes."
          ],
          warning: "Se non sabes que é un documento polo nome, ábreo cun toque antes de borralo. Se é importante, déixao!",
          mockup: "files-downloads"
        }
      ]
    },

    {
      id: "unused-apps",
      number: 6,
      icon: "🧩",
      title: "Quitar aplicacións que xa non usas",
      impact: "Aforra espazo e batería",
      impactLevel: "high",
      shortDesc: "Ás veces instalamos un xogo ou unha app dunha tenda que non volvemos abrir nunca. Desinstalala é moi sinxelo.",
      steps: [
        {
          title: "Pensa que aplicacións levas meses sen abrir",
          description: "Pasa polas pantallas do teu móbil e fíxate se hai xogos que xa non xogas, apps dunha viaxe pasada ou tendas que non usas.",
          bullets: [
            "Exemplos seguros de quitar: xogos vellos, apps de viaxes pasadas, lectores de QR antigos, apps duplicadas.",
            "NUNCA quites: Teléfono, Mensaxes, WhatsApp, Cámara, Galería/Fotos, Axustes nin a app do teu banco se a usas."
          ],
          safe: "Se algún día cambias de idea, calquera aplicación gratuíta pódese volver descargar de balde en 1 minuto.",
          mockup: "home-unused-app"
        },
        {
          title: {
            androidAll: "Mantén o dedo premido na app e escolle «Desinstalar»",
            iphone: "Mantén o dedo premido na app e escolle «Eliminar app»"
          },
          description: {
            androidAll: "Pon o dedo encima da icona da aplicación que non usas e déixao quieto 2 segundos (sen soltar). Sairá un menú pequeno: preme en Desinstalar (Desinstalar) e logo en Aceptar.",
            iphone: "Pon o dedo encima da icona da aplicación que non usas durante 2 segundos. Sairá un menú: preme en Eliminar app (en vermello) e logo en Eliminar aplicación."
          },
          warning: "Se no menú non aparece «Desinstalar» (só aparece «Quitar da pantalla»), é porque é unha aplicación de fábrica do teléfono. Déixaa tranquila.",
          safe: "O teu móbil sempre che vai pedir confirmación antes de desinstalar nada.",
          mockup: "uninstall-app-menu"
        }
      ]
    },

    {
      id: "cache-and-finish",
      number: 7,
      icon: "✨",
      title: {
        androidAll: "Limpar a caché («po dixital») e ver o resultado",
        iphone: "Limpar datos de Safari e ver o resultado"
      },
      impact: "Toque final seguro",
      impactLevel: "medium",
      shortDesc: {
        androidAll: "As apps coma Chrome, Facebook ou YouTube gardan arquivos temporais (caché) que ocupan moito. Borrar só a caché é totalmente seguro.",
        iphone: "Safari (internet) garda copias das páxinas que visitas. Limpar ese historial de webs libera espazo sen tocar as túas fotos."
      },
      steps: [
        {
          title: {
            androidAll: "Entra en Axustes → Aplicacións e escolle Chrome, Facebook ou YouTube",
            iphone: "Entra en Axustes → Aplicacións → Safari"
          },
          description: {
            androidAll: "Abre Axustes (roda dentada), busca Aplicacións (Aplicaciones) e toca nunha app que uses moito para ver cousas de internet, coma Chrome, Facebook ou YouTube.",
            iphone: "Abre Axustes (roda dentada), baixa ata Aplicacións (ou busca directamente Safari na lista) e toca na icona azul do compás: Safari."
          },
          safe: "As apps de internet e vídeos son as que máis «po dixital» acumulan co paso dos meses.",
          mockup: "cache-select-app"
        },
        {
          title: {
            androidAll: "Preme SÓ en «Borrar caché» (NUNCA en Borrar datos!)",
            iphone: "Preme en «Borrar historial e datos de sitios web»"
          },
          description: {
            androidAll: "Dentro da aplicación, entra en Almacenamento (Almacenamiento). Abaixo verás dous botóns: preme UNICAMENTE no botón «Borrar caché» (Limpar caché).",
            iphone: "Baixa pola pantalla de Safari ata ver en letras azuis «Borrar historial e datos de sitios web» (Borrar historial y datos de sitios web). Preme aí e confirma."
          },
          warning: {
            androidAll: "MOI IMPORTANTE: Preme SÓ en «Borrar caché». NON premas en «Borrar datos» nin «Eliminar almacenamento», porque iso pecharía a túa sesión nesa aplicación.",
            iphone: "Ao facer isto pecharanse as pestanas abertas de internet (non borra as túas fotos, contactos nin WhatsApp)."
          },
          safe: {
            androidAll: "Borrar a caché NON pecha a túa conta, NON borra contrasinais e NON borra fotos. É coma pasar o plumero!",
            iphone: "Todas as túas fotos, contactos, WhatsApp e aplicacións quedan exactamente igual."
          },
          mockup: "cache-clear-button"
        },
        {
          title: "Volve mirar o teu espazo libre e celebra o resultado!",
          description: "Volve a Axustes → Almacenamento (igual ca no Paso 1) e mira cantos GB libres tes agora. Seguro que o teu móbil respira moito mellor!",
          bullets: [
            "Compara o número de agora co que tiñas ao comezar.",
            "Anota abaixo o teu novo espazo libre para ver o resumo final."
          ],
          safe: "Conseguíchelo! Xa dominas os pasos principais para coidar o teu teléfono.",
          storageInline: "after",
          mockup: "storage-after"
        }
      ]
    }
  ];

  /**
   * Resolve unha misión completa adaptada a un dispositivo concreto.
   */
  function getMissionsForDevice(deviceId) {
    const dev = DEVICES[deviceId] || DEVICES.samsung;
    return MISSIONS.map((m) => ({
      id: m.id,
      number: m.number,
      icon: m.icon,
      title: pick(dev.id, m.title),
      impact: m.impact,
      impactLevel: m.impactLevel,
      shortDesc: pick(dev.id, m.shortDesc),
      steps: m.steps.map((s) => ({
        title: pick(dev.id, s.title),
        description: pick(dev.id, s.description),
        bullets: s.bullets ? pick(dev.id, s.bullets) : null,
        safe: s.safe ? pick(dev.id, s.safe) : null,
        warning: s.warning ? pick(dev.id, s.warning) : null,
        tip: s.tip ? pick(dev.id, s.tip) : null,
        storageInline: s.storageInline || null,
        mockup: s.mockup
      }))
    }));
  }

  return {
    DEVICES,
    getMissionsForDevice
  };
})();
