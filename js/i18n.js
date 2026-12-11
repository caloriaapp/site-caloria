(function () {
  var STORAGE_KEY = "caloria-lang";
  var SUPPORTED = { es: true, en: true, pt: true };
  // Fill these in once the app is live in the stores; empty shows "coming soon".
  var APPLE = {"es": "", "en": "", "pt": ""};
  var PLAY = "";
  var TIKTOK = {"es": "https://www.tiktok.com/@caloriaapp?lang=es", "en": "https://www.tiktok.com/@caloriaapp?lang=en", "pt": "https://www.tiktok.com/@caloriaapp?lang=pt-BR"};
  var BADGES = {
    apple: {
      es: "images/badges/apple-es.svg",
      en: "images/badges/apple-en.svg",
      pt: "images/badges/apple-pt.svg"
    },
    play: {
      es: "images/badges/play-es.png",
      en: "images/badges/play-en.png",
      pt: "images/badges/play-pt.png"
    }
  };

  var strings = {
    "es": {
      "meta.terms": "Términos de Uso - Calor.IA",
      "meta.privacy": "Política de Privacidad - Calor.IA",
      "meta.delete": "Eliminar Cuenta - Calor.IA",
      "meta.invite": "Te invitaron a un grupo - Calor.IA",
      "invite.h1": "Te invitaron a un grupo",
      "invite.lead": "Únete para compartir comidas, seguir el progreso juntos y mantener la motivación.",
      "invite.codeLabel": "Código de invitación",
      "invite.copy": "Copiar código",
      "invite.copied": "¡Código copiado!",
      "invite.copyFailed": "No se pudo copiar. Mantén presionado el código para copiarlo.",
      "invite.noCode": "Este enlace no tiene un código. Pide a quien te invitó que lo comparta de nuevo.",
      "invite.haveApp": "¿Ya tienes Calor.IA?",
      "invite.open": "Abrir en la app",
      "invite.newHere": "¿Aún no tienes la app?",
      "invite.step1": "Copia el código de arriba.",
      "invite.step2": "Descarga Calor.IA y crea tu cuenta.",
      "invite.step3": "Ve a Grupos › Únete a un grupo y pega el código.",
      "nav.terms": "Términos",
      "nav.privacy": "Privacidad",
      "nav.contact": "Contacto",
      "nav.open": "Abrir menú",
      "nav.close": "Cerrar menú",
      "lang.label": "Idioma",
      "store.app": "Consíguelo en el App Store",
      "store.play": "Consíguelo en Google Play",
      "footer.privacy": "Privacidad",
      "footer.terms": "Términos",
      "footer.delete": "Eliminar cuenta",
      "footer.contact": "Contacto",
      "footer.copy": "Propiedad y operado por GGGAM Enterprises LLC 2",
      "delete.h1": "Eliminar Cuenta y Datos",
      "delete.updated": "Última actualización: 8 de diciembre de 2026",
      "delete.h2request": "Solicitud de Eliminación de Cuenta",
      "delete.p1": "Si deseas eliminar tu cuenta de Calor.IA y todos los datos asociados, puedes hacerlo siguiendo estos pasos:",
      "delete.h3steps": "Pasos para Eliminar tu Cuenta:",
      "delete.step1": "<strong>Envía un correo electrónico</strong> a <a href=\"mailto:caloriaapp@proton.me\">caloriaapp@proton.me</a> con el asunto \"Solicitud de Eliminación de Cuenta\"",
      "delete.step2": "<strong>Incluye la siguiente información</strong> en tu solicitud:",
      "delete.liEmail": "Tu dirección de correo electrónico asociada a la cuenta",
      "delete.liUser": "Tu nombre de usuario (si aplica)",
      "delete.liConfirm": "Una confirmación de que deseas eliminar permanentemente tu cuenta y todos los datos asociados",
      "delete.step3": "<strong>Espera nuestra confirmación</strong> - Procesaremos tu solicitud dentro de 30 días hábiles",
      "delete.h2removed": "Datos que se Eliminarán",
      "delete.pRemoved": "Al eliminar tu cuenta, se eliminarán permanentemente los siguientes datos:",
      "delete.liProfile": "Información de perfil de usuario (nombre, correo electrónico, nombre de usuario)",
      "delete.liHistory": "Historial de uso de la aplicación",
      "delete.liPrefs": "Preferencias y configuraciones de la cuenta",
      "delete.liContent": "Cualquier contenido generado o guardado dentro de la aplicación",
      "delete.liAuth": "Datos de autenticación y sesiones",
      "delete.h2kept": "Datos que se Pueden Retener",
      "delete.pKept": "Por razones legales y operativas, podemos retener cierta información por períodos específicos:",
      "delete.liTx": "<strong>Información de transacciones:</strong> Se puede retener información relacionada con compras o suscripciones durante el período requerido por ley (generalmente 7 años para fines fiscales y contables)",
      "delete.liSecurity": "<strong>Registros de seguridad:</strong> Podemos mantener registros de actividades sospechosas o fraudulentas para proteger nuestros servicios y otros usuarios",
      "delete.liAnon": "<strong>Datos anonimizados:</strong> Podemos conservar datos agregados y anonimizados que no identifiquen personalmente a ningún usuario",
      "delete.h2period": "Período de Retención",
      "delete.pPeriod": "Después de recibir tu solicitud de eliminación:",
      "delete.li30": "Procesaremos la eliminación de tu cuenta y datos personales dentro de <strong>30 días hábiles</strong>",
      "delete.liLegal": "Los datos que debemos retener por razones legales se conservarán según lo requiera la ley aplicable",
      "delete.liGone": "Una vez eliminados, los datos no se pueden recuperar",
      "delete.h2more": "Información Adicional",
      "delete.pMore": "Si tienes preguntas sobre el proceso de eliminación de cuenta o sobre qué datos se eliminarán o retendrán, puedes contactarnos en:",
      "delete.email": "Email:",
      "delete.address": "Dirección:",
      "delete.warn": "<strong>⚠️ Importante:</strong> La eliminación de tu cuenta es permanente e irreversible. Asegúrate de que realmente deseas eliminar tu cuenta antes de enviar la solicitud.",
      "delete.cta": "Solicitar Eliminación de Cuenta",
      "delete.mailSubject": "Solicitud de Eliminación de Cuenta",
      "store.soon": "Próximamente en App Store y Google Play",
      "meta.home": "Calor.IA — Contador de calorías con IA",
      "hero.eyebrow": "TU NUTRICIONISTA PERSONAL",
      "hero.title": "Contar calorías nunca fue tan fácil",
      "hero.lede": "Toma una foto de tu comida y Calor.IA calcula las calorías y los macronutrientes al instante. Un plan a tu medida para bajar, mantener o subir de peso.",
      "phone.label": "Funciones de Calor.IA",
      "features.title": "Todo lo que necesitas para comer mejor",
      "features.sub": "Cinco herramientas reales de la app para llegar a tu meta sin complicarte.",
      "f1": "Foto de tu comida",
      "f1Body": "Toma una foto y la IA calcula calorías y macros en segundos.",
      "f2": "Registro por voz",
      "f2Body": "Di lo que comiste y la app lo anota por ti.",
      "f3": "Macros y metas",
      "f3Body": "Proteínas, carbohidratos y grasas con metas hechas para ti.",
      "f4": "Pasos y ejercicio",
      "f4Body": "Suma tus pasos y entrenamientos para ver lo que quemas.",
      "f5": "Rachas y grupos",
      "f5Body": "Mantén tu racha, gana insignias y avanza con amigos.",
      "faq.title": "Preguntas frecuentes",
      "faq.sub": "Lo esencial para empezar a usarla con confianza.",
      "faq.q1": "¿Cómo calcula las calorías?",
      "faq.a1": "Tomas una foto de tu plato y la IA identifica los alimentos y estima sus calorías, proteínas, carbohidratos y grasas. Siempre puedes revisar y ajustar el resultado.",
      "faq.q2": "¿Puedo registrar sin tomar foto?",
      "faq.a2": "Sí. También puedes registrar por voz, buscar alimentos o escribir las calorías a mano.",
      "faq.q3": "¿Sirve para bajar de peso?",
      "faq.a3": "Al empezar, Calor.IA te hace unas preguntas y arma un plan para bajar, mantener o subir de peso, con metas diarias de calorías y macros.",
      "faq.q4": "¿Puedo usarla con amigos?",
      "faq.a4": "Sí. Crea o únete a grupos, compara tu progreso y mantén la motivación con rachas e insignias.",
      "faq.q5": "¿Qué pasa con mi privacidad?",
      "faq.a5": "Tus fotos están seguras y nunca se comparten sin tu permiso. Si tienes dudas, escríbenos a <a href=\"mailto:caloriaapp@proton.me\">caloriaapp@proton.me</a> o revisa la <a href=\"politica-de-privacidad.html\">política de privacidad</a>.",
      "cta.title": "Empieza a comer mejor hoy",
      "cta.sub": "Descarga Calor.IA en iOS o Android y registra tu primera comida.",
      "phone.role": "carrusel"
    },
    "en": {
      "meta.terms": "Terms of Use - Calor.IA",
      "meta.privacy": "Privacy Policy - Calor.IA",
      "meta.delete": "Delete Account - Calor.IA",
      "meta.invite": "You're invited to a group - Calor.IA",
      "invite.h1": "You're invited to a group",
      "invite.lead": "Join to share meals, follow each other's progress and stay motivated together.",
      "invite.codeLabel": "Invite code",
      "invite.copy": "Copy code",
      "invite.copied": "Code copied!",
      "invite.copyFailed": "Couldn't copy. Press and hold the code to copy it.",
      "invite.noCode": "This link has no code. Ask the person who invited you to share it again.",
      "invite.haveApp": "Already have Calor.IA?",
      "invite.open": "Open in the app",
      "invite.newHere": "Don't have the app yet?",
      "invite.step1": "Copy the code above.",
      "invite.step2": "Download Calor.IA and create your account.",
      "invite.step3": "Go to Groups › Join a group and paste the code.",
      "nav.terms": "Terms",
      "nav.privacy": "Privacy",
      "nav.contact": "Contact",
      "nav.open": "Open menu",
      "nav.close": "Close menu",
      "lang.label": "Language",
      "store.app": "Download on the App Store",
      "store.play": "Get it on Google Play",
      "footer.privacy": "Privacy",
      "footer.terms": "Terms",
      "footer.delete": "Delete account",
      "footer.contact": "Contact",
      "footer.copy": "Owned and operated by GGGAM Enterprises LLC 2",
      "delete.h1": "Delete Account and Data",
      "delete.updated": "Last updated: December 8, 2026",
      "delete.h2request": "Account Deletion Request",
      "delete.p1": "If you want to delete your Calor.IA account and all associated data, follow these steps:",
      "delete.h3steps": "How to delete your account:",
      "delete.step1": "<strong>Send an email</strong> to <a href=\"mailto:caloriaapp@proton.me\">caloriaapp@proton.me</a> with the subject \"Account Deletion Request\"",
      "delete.step2": "<strong>Include the following</strong> in your request:",
      "delete.liEmail": "The email address linked to the account",
      "delete.liUser": "Your username (if applicable)",
      "delete.liConfirm": "Confirmation that you want to permanently delete your account and all associated data",
      "delete.step3": "<strong>Wait for our confirmation</strong> — we will process your request within 30 business days",
      "delete.h2removed": "Data we will delete",
      "delete.pRemoved": "When you delete your account, the following data is permanently removed:",
      "delete.liProfile": "Profile information (name, email, username)",
      "delete.liHistory": "App usage history",
      "delete.liPrefs": "Account preferences and settings",
      "delete.liContent": "Any content generated or saved in the app",
      "delete.liAuth": "Authentication data and sessions",
      "delete.h2kept": "Data we may retain",
      "delete.pKept": "For legal and operational reasons, we may keep some information for specific periods:",
      "delete.liTx": "<strong>Transaction information:</strong> Purchase or subscription records may be kept for the period required by law (usually 7 years for tax and accounting)",
      "delete.liSecurity": "<strong>Security logs:</strong> We may keep records of suspicious or fraudulent activity to protect our services and other users",
      "delete.liAnon": "<strong>Anonymized data:</strong> We may keep aggregated, anonymized data that does not identify any user",
      "delete.h2period": "Retention period",
      "delete.pPeriod": "After we receive your deletion request:",
      "delete.li30": "We will delete your account and personal data within <strong>30 business days</strong>",
      "delete.liLegal": "Data we must keep for legal reasons will be retained as required by applicable law",
      "delete.liGone": "Once deleted, the data cannot be recovered",
      "delete.h2more": "More information",
      "delete.pMore": "If you have questions about the deletion process or which data is removed or retained, contact us at:",
      "delete.email": "Email:",
      "delete.address": "Address:",
      "delete.warn": "<strong>⚠️ Important:</strong> Account deletion is permanent and irreversible. Make sure you really want to delete your account before you send the request.",
      "delete.cta": "Request account deletion",
      "delete.mailSubject": "Account Deletion Request",
      "store.soon": "Coming soon to the App Store and Google Play",
      "meta.home": "Calor.IA — AI Calorie Counter",
      "hero.eyebrow": "YOUR PERSONAL NUTRITIONIST",
      "hero.title": "Counting calories has never been so easy",
      "hero.lede": "Snap a photo of your meal and Calor.IA works out the calories and macros instantly. A plan built for you to lose, maintain or gain weight.",
      "phone.label": "Calor.IA features",
      "features.title": "Everything you need to eat better",
      "features.sub": "Five real tools from the app to reach your goal without the hassle.",
      "f1": "Snap your meal",
      "f1Body": "Take a photo and the AI estimates calories and macros in seconds.",
      "f2": "Voice logging",
      "f2Body": "Say what you ate and the app logs it for you.",
      "f3": "Macros and goals",
      "f3Body": "Protein, carbs and fat with goals made for you.",
      "f4": "Steps and workouts",
      "f4Body": "Add your steps and workouts to see what you burn.",
      "f5": "Streaks and groups",
      "f5Body": "Keep your streak, earn badges and progress with friends.",
      "faq.title": "Frequently asked questions",
      "faq.sub": "The essentials to start using it with confidence.",
      "faq.q1": "How does it count calories?",
      "faq.a1": "Take a photo of your plate and the AI identifies the foods and estimates their calories, protein, carbs and fat. You can always review and adjust the result.",
      "faq.q2": "Can I log without a photo?",
      "faq.a2": "Yes. You can also log by voice, search for foods or type in calories by hand.",
      "faq.q3": "Does it help me lose weight?",
      "faq.a3": "When you start, Calor.IA asks a few questions and builds a plan to lose, maintain or gain weight, with daily calorie and macro goals.",
      "faq.q4": "Can I use it with friends?",
      "faq.a4": "Yes. Create or join groups, compare progress and stay motivated with streaks and badges.",
      "faq.q5": "What about my privacy?",
      "faq.a5": "Your photos are secure and are never shared without your consent. Questions? Email us at <a href=\"mailto:caloriaapp@proton.me\">caloriaapp@proton.me</a> or read the <a href=\"politica-de-privacidad.html\">privacy policy</a>.",
      "cta.title": "Start eating better today",
      "cta.sub": "Download Calor.IA on iOS or Android and log your first meal.",
      "phone.role": "carousel"
    },
    "pt": {
      "meta.terms": "Termos de Uso - Calor.IA",
      "meta.privacy": "Política de Privacidade - Calor.IA",
      "meta.delete": "Excluir Conta - Calor.IA",
      "meta.invite": "Você foi convidado para um grupo - Calor.IA",
      "invite.h1": "Você foi convidado para um grupo",
      "invite.lead": "Entre para compartilhar refeições, acompanhar o progresso juntos e manter a motivação.",
      "invite.codeLabel": "Código de convite",
      "invite.copy": "Copiar código",
      "invite.copied": "Código copiado!",
      "invite.copyFailed": "Não foi possível copiar. Toque e segure o código para copiá-lo.",
      "invite.noCode": "Este link não tem um código. Peça para quem te convidou compartilhar de novo.",
      "invite.haveApp": "Já tem o Calor.IA?",
      "invite.open": "Abrir no app",
      "invite.newHere": "Ainda não tem o app?",
      "invite.step1": "Copie o código acima.",
      "invite.step2": "Baixe o Calor.IA e crie sua conta.",
      "invite.step3": "Vá em Grupos › Entrar em um grupo e cole o código.",
      "nav.terms": "Termos",
      "nav.privacy": "Privacidade",
      "nav.contact": "Contato",
      "nav.open": "Abrir menu",
      "nav.close": "Fechar menu",
      "lang.label": "Idioma",
      "store.app": "Baixar na App Store",
      "store.play": "Disponível no Google Play",
      "footer.privacy": "Privacidade",
      "footer.terms": "Termos",
      "footer.delete": "Excluir conta",
      "footer.contact": "Contato",
      "footer.copy": "Propriedade e operação de GGGAM Enterprises LLC 2",
      "delete.h1": "Excluir Conta e Dados",
      "delete.updated": "Última atualização: 8 de dezembro de 2026",
      "delete.h2request": "Pedido de exclusão de conta",
      "delete.p1": "Se quiser excluir sua conta do Calor.IA e todos os dados associados, siga estes passos:",
      "delete.h3steps": "Como excluir sua conta:",
      "delete.step1": "<strong>Envie um e-mail</strong> para <a href=\"mailto:caloriaapp@proton.me\">caloriaapp@proton.me</a> com o assunto \"Pedido de exclusão de conta\"",
      "delete.step2": "<strong>Inclua as seguintes informações</strong> no pedido:",
      "delete.liEmail": "O e-mail associado à conta",
      "delete.liUser": "Seu nome de usuário (se houver)",
      "delete.liConfirm": "Uma confirmação de que você deseja excluir permanentemente a conta e todos os dados associados",
      "delete.step3": "<strong>Aguarde nossa confirmação</strong> — processaremos o pedido em até 30 dias úteis",
      "delete.h2removed": "Dados que serão excluídos",
      "delete.pRemoved": "Ao excluir a conta, os seguintes dados são removidos de forma permanente:",
      "delete.liProfile": "Informações de perfil (nome, e-mail, nome de usuário)",
      "delete.liHistory": "Histórico de uso do aplicativo",
      "delete.liPrefs": "Preferências e configurações da conta",
      "delete.liContent": "Qualquer conteúdo gerado ou salvo no aplicativo",
      "delete.liAuth": "Dados de autenticação e sessões",
      "delete.h2kept": "Dados que podem ser retidos",
      "delete.pKept": "Por razões legais e operacionais, podemos manter certas informações por períodos específicos:",
      "delete.liTx": "<strong>Informações de transação:</strong> Dados de compras ou assinaturas podem ser retidos pelo período exigido por lei (geralmente 7 anos para fins fiscais e contábeis)",
      "delete.liSecurity": "<strong>Registros de segurança:</strong> Podemos manter registros de atividades suspeitas ou fraudulentas para proteger nossos serviços e outros usuários",
      "delete.liAnon": "<strong>Dados anonimizados:</strong> Podemos conservar dados agregados e anonimizados que não identifiquem nenhum usuário",
      "delete.h2period": "Período de retenção",
      "delete.pPeriod": "Depois de recebermos o pedido de exclusão:",
      "delete.li30": "Excluiremos sua conta e dados pessoais em até <strong>30 dias úteis</strong>",
      "delete.liLegal": "Os dados que precisamos reter por razões legais serão conservados conforme a lei aplicável",
      "delete.liGone": "Depois de excluídos, os dados não podem ser recuperados",
      "delete.h2more": "Informações adicionais",
      "delete.pMore": "Se tiver dúvidas sobre o processo de exclusão ou sobre quais dados serão removidos ou retidos, fale conosco em:",
      "delete.email": "E-mail:",
      "delete.address": "Endereço:",
      "delete.warn": "<strong>⚠️ Importante:</strong> A exclusão da conta é permanente e irreversível. Tenha certeza de que realmente deseja excluir a conta antes de enviar o pedido.",
      "delete.cta": "Solicitar exclusão da conta",
      "delete.mailSubject": "Pedido de exclusão de conta",
      "store.soon": "Em breve na App Store e no Google Play",
      "meta.home": "Calor.IA — Contador de calorias com IA",
      "hero.eyebrow": "SEU NUTRICIONISTA PESSOAL",
      "hero.title": "Contar calorias nunca foi tão fácil",
      "hero.lede": "Tire uma foto da sua refeição e o Calor.IA calcula as calorias e os macronutrientes na hora. Um plano feito para você emagrecer, manter ou ganhar peso.",
      "phone.label": "Recursos do Calor.IA",
      "features.title": "Tudo o que você precisa para comer melhor",
      "features.sub": "Cinco ferramentas reais do app para chegar à sua meta sem complicação.",
      "f1": "Foto da refeição",
      "f1Body": "Tire uma foto e a IA calcula calorias e macros em segundos.",
      "f2": "Registro por voz",
      "f2Body": "Diga o que você comeu e o app registra para você.",
      "f3": "Macros e metas",
      "f3Body": "Proteínas, carboidratos e gorduras com metas feitas para você.",
      "f4": "Passos e exercícios",
      "f4Body": "Some seus passos e treinos para ver quanto você queima.",
      "f5": "Sequências e grupos",
      "f5Body": "Mantenha sua sequência, ganhe medalhas e evolua com amigos.",
      "faq.title": "Perguntas frequentes",
      "faq.sub": "O essencial para começar a usar com confiança.",
      "faq.q1": "Como ele calcula as calorias?",
      "faq.a1": "Você tira uma foto do prato e a IA identifica os alimentos e estima calorias, proteínas, carboidratos e gorduras. Você sempre pode revisar e ajustar o resultado.",
      "faq.q2": "Posso registrar sem tirar foto?",
      "faq.a2": "Sim. Você também pode registrar por voz, buscar alimentos ou digitar as calorias manualmente.",
      "faq.q3": "Ajuda a emagrecer?",
      "faq.a3": "No início, o Calor.IA faz algumas perguntas e monta um plano para emagrecer, manter ou ganhar peso, com metas diárias de calorias e macros.",
      "faq.q4": "Posso usar com amigos?",
      "faq.a4": "Sim. Crie ou entre em grupos, compare o progresso e mantenha a motivação com sequências e medalhas.",
      "faq.q5": "E a minha privacidade?",
      "faq.a5": "Suas fotos ficam seguras e nunca são compartilhadas sem sua permissão. Dúvidas? Escreva para <a href=\"mailto:caloriaapp@proton.me\">caloriaapp@proton.me</a> ou leia a <a href=\"politica-de-privacidad.html\">política de privacidade</a>.",
      "cta.title": "Comece a comer melhor hoje",
      "cta.sub": "Baixe o Calor.IA no iOS ou Android e registre sua primeira refeição.",
      "phone.role": "carrossel"
    }
  };
  function normalize(code) {
    var value = (code || "").toLowerCase();
    if (value.indexOf("pt") === 0) return "pt";
    if (value.indexOf("es") === 0) return "es";
    if (value.indexOf("en") === 0) return "en";
    return "";
  }

  function detect() {
    var booted = normalize(document.documentElement.getAttribute("data-lang"));
    if (SUPPORTED[booted]) return booted;

    try {
      var params = new URLSearchParams(window.location.search);
      var fromQuery = normalize(params.get("lang"));
      if (SUPPORTED[fromQuery]) return fromQuery;
    } catch (e) {}

    try {
      var stored = normalize(window.localStorage.getItem(STORAGE_KEY));
      if (SUPPORTED[stored]) return stored;
    } catch (e2) {}

    var list = navigator.languages && navigator.languages.length
      ? navigator.languages
      : [navigator.language || navigator.userLanguage];
    for (var i = 0; i < list.length; i++) {
      var match = normalize(list[i]);
      if (SUPPORTED[match]) return match;
    }
    return "es";
  }

  function t(lang, key) {
    return (strings[lang] && strings[lang][key]) || strings.es[key] || "";
  }

  function setText(el, value) {
    el.textContent = value;
  }

  function applyAttributes(el, lang) {
    var spec = el.getAttribute("data-i18n-attr");
    if (!spec) return;
    spec.split(",").forEach(function (part) {
      var bits = part.split(":");
      if (bits.length < 2) return;
      el.setAttribute(bits[0].trim(), t(lang, bits[1].trim()));
    });
  }

  function apply(lang) {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.documentElement.setAttribute("data-lang", lang);

    var page = document.documentElement.getAttribute("data-page") || "home";
    document.title = t(lang, "meta." + page);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      setText(el, t(lang, el.getAttribute("data-i18n")));
    });
    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      el.innerHTML = t(lang, el.getAttribute("data-i18n-html"));
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      applyAttributes(el, lang);
    });
    document.querySelectorAll("[data-store]").forEach(function (el) {
      var kind = el.getAttribute("data-store");
      var url = kind === "apple" ? (APPLE[lang] || APPLE.es) : PLAY;
      if (url) {
        el.href = url;
        el.classList.remove("is-soon");
        el.removeAttribute("aria-disabled");
      } else {
        el.removeAttribute("href");
        el.classList.add("is-soon");
        el.setAttribute("aria-disabled", "true");
      }
    });
    document.querySelectorAll("[data-store-soon]").forEach(function (el) {
      el.hidden = Boolean(APPLE.es && PLAY);
    });
    document.querySelectorAll("[data-badge]").forEach(function (img) {
      var kind = img.getAttribute("data-badge");
      if (BADGES[kind] && BADGES[kind][lang]) img.src = BADGES[kind][lang];
    });
    document.querySelectorAll("[data-social='tiktok']").forEach(function (el) {
      el.href = TIKTOK[lang] || TIKTOK.es;
    });
    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    var mailCta = document.querySelector("[data-delete-mail]");
    if (mailCta) {
      mailCta.href = "mailto:caloriaapp@proton.me?subject=" + encodeURIComponent(t(lang, "delete.mailSubject"));
    }

    var header = document.querySelector(".site-header");
    var toggle = document.querySelector(".nav-toggle");
    if (header && toggle) {
      var open = header.classList.contains("is-open");
      toggle.setAttribute("aria-label", t(lang, open ? "nav.close" : "nav.open"));
    }

  }

  function setLang(lang) {
    if (!SUPPORTED[lang]) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {}
    try {
      var url = new URL(window.location.href);
      url.searchParams.set("lang", lang);
      window.history.replaceState({}, "", url);
    } catch (e2) {}
    apply(lang);
  }

  var current = detect();
  try {
    window.localStorage.setItem(STORAGE_KEY, current);
  } catch (e3) {}

  window.SiteI18n = {
    lang: function () {
      return current;
    },
    t: function (key) {
      return t(current, key);
    },
    setLang: function (lang) {
      current = lang;
      setLang(lang);
    }
  };

  apply(current);

  document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.SiteI18n.setLang(btn.getAttribute("data-set-lang"));
    });
  });
})();
