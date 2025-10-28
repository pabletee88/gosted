"use strict";
(function () {
  // ---------- Data ----------
  const products = [
{ id: "stay-unseen-tee", name: "Stay Unseen Tee", category: "tee", price: 15, color: "white", ranking: 3, sizes: ["S","M","L","XL"], images: { main: "images/logo.png", back: "images/logo.png", detail: "images/logo.png" }, stock: 23,
      desc: { es: "Camiseta oversize blanca con logo GOSTED.", en: "Oversized white tee with GOSTED logo." },
      material: { es: "100% algodón premium", en: "100% premium cotton" },
      fit: { es: "Corte oversize", en: "Oversize cut" },
      origin: { es: "Hecho en Portugal", en: "Made in Portugal" }
    },
{ id: "stay-unseen-hoodie", name: "Stay Unseen Hoodie", category: "hoodie", price: 25, color: "black", ranking: 2, sizes: ["S","M","L","XL"], images: { main: "images/logo.png", back: "images/logo.png", detail: "images/logo.png" }, stock: 17,
      desc: { es: "Sudadera negra premium.", en: "Premium black hoodie." },
      material: { es: "100% algodón pesado", en: "100% heavyweight cotton jersey" },
      fit: { es: "Corte oversize", en: "Oversize cut" },
      origin: { es: "Hecho en Portugal", en: "Made in Portugal" }
    },
{ id: "stay-unseen-zipper", name: "Stay Unseen Zipper", category: "zipper", price: 55, color: "gray", ranking: 1, sizes: ["S","M","L","XL"], images: { main: "zipper/delante.png", back: "zipper/atras.png", detail: "zipper/delante.png" }, stock: 31,
      desc: { es: "Sudadera con cremallera gris carbón.", en: "Carbon gray zip hoodie." },
      material: { es: "100% algodón premium", en: "100% premium cotton" },
      fit: { es: "Corte oversize", en: "Oversize cut" },
      origin: { es: "Hecho en Portugal", en: "Made in Portugal" }
    },
  ];

  // ---------- State ----------
  const currencyRates = { EUR: 1, USD: 1.08, GBP: 0.86, JPY: 160, CNY: 7.8 };
  const currencySymbols = { EUR: "€", USD: "$", GBP: "£", JPY: "¥", CNY: "¥" };
  let currentCurrency = localStorage.getItem("currency") || "EUR";
  let currentLanguage = localStorage.getItem("lang") || "es";
  let cart = [];
  let currentProduct = null;
  let selectedSize = null;

  // Variables para la galería/zoom (Lightbox)
  let currentLightboxImages = []; 
  let currentLightboxIndex = 0;

// ---------- Translations (full) ----------
  const translations = {
    es: {
      halloween_banner: "🎃 Evento Halloween: La Colección 'Stay Unseen' — Disponible Hasta el 31 de Octubre",
      nav_home: "Inicio",
      nav_collection: "Colección",
      nav_about: "Sobre Nosotros",
      nav_contact: "Contacto",
      hero_button1: "Explorar la Colección",
      hero_button2: "Únete al Movimiento",
      event_text: "El invisible se levanta este Halloween.",
      explore_button: "Explora la Colección",
      collection_title: "Colección Stay Unseen",
      collection_desc: "Colección premium de edición limitada para Halloween",
      view_product: "Ver Producto",
      add_to_cart: "Añadir al Carrito",
      material_label: "Material",
      fit_label: "Corte",
      made_in: "Origen",
      sizes_label: "Tallas",
      stock_label: "Disponibles",
      storytelling: "Muévete en silencio. Permanece invisible.",
      about_title: "Sobre GOSTED",
      about_text: "Nacido en las sombras de la ciudad. GOSTED combina minimalismo y rebeldía — creado para aquellos que se mueven invisibles.",
      about_story: "Fundada por tres amigos en 2022, con el compromiso de crear streetwear asequible y de calidad. Todos merecen expresar su identidad con confianza, sin importar su presupuesto.",
      about_mission_title: "Nuestra Misión",
      about_mission_quote: "Todos merecen expresar su identidad con confianza.",
      about_mission_text: "Combinamos minimalismo y rebeldía, creando piezas para quienes entienden que el verdadero estilo viene de adentro. GOSTED no es solo ropa — es una mentalidad, un movimiento para los invisibles.",
      newsletter_text: "Únete a los invisibles.",
      subscribe_button: "Suscribirse",
      email_placeholder: "Tu email",
      no_results: "No se encontraron productos que coincidan con tus filtros.",
      try_different_filters: "Intenta ajustar tus filtros.",
      footer_shop: "Tienda",
      footer_support: "Soporte",
      footer_social: "Social",
      footer_legal: "Legal",
      footer_collection: "Colección Stay Unseen",
      footer_new_arrivals: "Novedades",
      footer_all_products: "Todos los Productos",
      footer_faq: "Preguntas Frecuentes",
      footer_shipping: "Envíos y Devoluciones",
      footer_size_guide: "Guía de Tallas",
      footer_contact: "Contáctanos",
      footer_privacy: "Política de Privacidad",
      footer_terms: "Términos y Condiciones",
      footer_refund: "Política de Reembolso",
      cart_title: "Carrito de Compras",
      cart_subtotal: "Subtotal",
      cart_total: "Total",
      cart_quantity: "Cantidad",
      cart_remove: "Eliminar",
      cart_empty: "Tu carrito está vacío",
      cart_checkout: "Finalizar Compra",
      cart_free_shipping: "Envío gratuito en pedidos superiores a €100",
      contact_title: "Contacto",
      contact_info: "Ponte en contacto con nosotros:",
      contact_name: "Nombre",
      contact_email: "Email",
      contact_message: "Mensaje",
      contact_send: "Enviar Mensaje",
      error_404: "Te perdiste en las sombras",
      return_home: "Volver al inicio",
      days: "días",
      hours: "horas",
      minutes: "minutos",
      seconds: "segundos",
      product_details_title: "Detalles Técnicos",
      stock_left: "restantes en stock",
      size_label: "Talla:",
      recommendations_title: "También te puede gustar",
      size_required: "Por favor selecciona una talla",
      added_to_cart: "añadido al carrito!",
      newsletter_success: "¡Gracias por suscribirte!",
      message_sent: "¡Mensaje enviado! Te responderemos pronto.",
      empty_cart_error: "Tu carrito está vacío",
      faq_title: "Preguntas Frecuentes",
      faq_q1: "¿Qué es la Colección Stay Unseen?",
      faq_a1: "La Colección Stay Unseen es nuestra línea premium de edición limitada para Halloween. Inspirada en la cultura urbana nocturna, combina minimalismo oscuro con elementos streetwear únicos. Solo disponible hasta el 31 de octubre.",
      faq_q2: "¿Cómo elijo mi talla correcta?",
      faq_a2: "Consulta nuestra guía de tallas detallada. Nuestras prendas tienen un corte regular, pero si prefieres un ajuste más holgado, considera una talla superior. También puedes usar nuestro asistente de tallas personalizado.",
      faq_q3: "¿Cuánto cuesta el envío?",
      faq_a3: "Ofrecemos envío gratuito para pedidos superiores a €100. Para pedidos menores, el envío estándar cuesta €5 (3-5 días) y el exprés €15 (1-2 días). Todas las entregas incluyen número de seguimiento.",
      faq_q4: "¿Cuál es la política de devoluciones?",
      faq_a4: "Tienes 30 días desde la entrega para devolver cualquier artículo. Los productos deben estar sin usar, sin lavar y con todas las etiquetas. Las devoluciones dentro de la UE son gratuitas.",
      faq_q5: "¿De qué material están hechas las prendas?",
      faq_a5: "Usamos algodón 100% orgánico de alta calidad para nuestras camisetas y mezclas premium de algodón-poliéster para sudaderas y zippers. Todas nuestras prendas son pre-encogidas y teñidas con tintes resistentes.",
      faq_q6: "¿Hacen envíos internacionales?",
      faq_a6: "Sí, enviamos a todo el mundo. Los tiempos y costos de envío internacional varían según el destino. Los pedidos fuera de la UE pueden estar sujetos a aranceles e impuestos locales.",
      faq_q7: "¿Cómo puedo rastrear mi pedido?",
      faq_a7: "Una vez que tu pedido sea procesado, recibirás un email de confirmación con tu número de seguimiento. Puedes rastrear tu envío directamente desde el enlace incluido en el email.",
      faq_q8: "¿Qué métodos de pago aceptan?",
      faq_a8: "Aceptamos tarjetas de crédito/débito (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay y transferencias bancarias. Todos los pagos son procesados de forma segura.",
      size_guide_title: "Guía de Tallas",
      size_assistant_title: "Asistente de Tallas",
      size_assistant_desc: "Responde estas preguntas para obtener una recomendación personalizada",
      height_label: "Altura (cm)",
      weight_label: "Peso (kg)",
      fit_preference_label: "Ajuste preferido",
      product_type_label: "Tipo de producto",
      select_fit: "Selecciona ajuste",
      fit_tight: "Ajustado",
      fit_regular: "Regular",
      fit_loose: "Holgado",
      select_product: "Selecciona producto",
      product_tee: "Camiseta",
      product_hoodie: "Sudadera",
      product_zipper: "Zipper",
      get_recommendation: "Obtener Recomendación",
      recommendation_title: "Recomendación",
      size_charts_title: "Tablas de Tallas",
      tee_chart_title: "Camisetas (Stay Unseen Tee)",
      hoodie_chart_title: "Sudaderas (Stay Unseen Hoodie)",
      zipper_chart_title: "Zippers (Stay Unseen Zipper)",
      size_header: "Talla",
      chest_header: "Pecho (cm)",
      length_header: "Largo (cm)",
      sleeve_header: "Manga (cm)",
      shoulder_header: "Hombro (cm)",
      how_to_measure_title: "Cómo Medir",
      chest_measure: "Pecho",
      chest_measure_desc: "Mide alrededor de la parte más ancha del pecho",
      length_measure: "Largo",
      length_measure_desc: "Desde el hombro hasta el borde inferior",
      sleeve_measure: "Manga",
      sleeve_measure_desc: "Desde el hombro hasta el puño",
      shoulder_measure: "Hombro",
      shoulder_measure_desc: "De hombro a hombro",
      shipping_returns_title: "Envíos y Devoluciones",
      shipping_section_title: "Envíos",
      free_shipping_info: "Envío gratuito en pedidos superiores a 100€",
      standard_shipping_info: "Envío estándar: 3-5 días hábiles (5€)",
      express_shipping_info: "Envío exprés: 1-2 días hábiles (15€)",
      international_shipping_info: "Envío internacional disponible",
      tracking_info: "Número de seguimiento proporcionado",
      returns_section_title: "Devoluciones",
      return_period_info: "Política de devolución de 30 días desde la fecha de entrega",
      return_condition_info: "Los artículos deben estar sin usar, sin lavar, con etiquetas",
      return_packaging_info: "Los artículos deben estar en el embalaje original",
      return_shipping_info: "Devoluciones gratuitas dentro de la UE",
      how_to_return_title: "Cómo devolver",
      return_step_1: "Envía un email a hello@gosted.com con tu número de pedido",
      return_step_2: "Te enviamos una etiqueta de devolución",
      return_step_3: "Empaca los artículos de forma segura",
      return_step_4: "Deposita en la oficina de correos",
      return_step_5: "Reembolso procesado en 7-14 días después de recibir la devolución",
      exchanges_title: "Intercambios",
      exchanges_info: "Contáctanos para intercambios. Sujeto a disponibilidad.",
      non_returnable_title: "Artículos No Retornables",
      final_sale_items: "Artículos de venta final",
      no_tags_items: "Artículos sin etiquetas",
      worn_damaged_items: "Artículos usados o dañados",
      privacy_policy_title: "Política de Privacidad",
      privacy_intro: "En GOSTED, protegemos tu privacidad y tus datos personales.",
      info_collection_title: "Información que Recopilamos",
      personal_info: "Información personal (nombre, email, dirección)",
      payment_info: "Información de pago",
      usage_info: "Información de uso del sitio web",
      info_usage_title: "Cómo Usamos tu Información",
      process_orders: "Procesar pedidos",
      improve_service: "Mejorar nuestro servicio",
      marketing_communications: "Comunicaciones de marketing (con consentimiento)",
      data_security_title: "Seguridad de Datos",
      security_measures: "Implementamos medidas de seguridad para proteger tus datos personales.",
      user_rights_title: "Tus Derechos",
      access_right: "Derecho de acceso a tus datos",
      deletion_right: "Derecho de eliminación",
      correction_right: "Derecho de corrección",
      contact_privacy_title: "Contacto",
      privacy_contact_info: "Para consultas sobre privacidad: hello@gosted.com",
      terms_conditions_title: "Términos y Condiciones",
      acceptance_terms_title: "Aceptación de Términos",
      acceptance_terms_text: "Al usar nuestro sitio web, aceptas estos términos y condiciones.",
      products_pricing_title: "Productos y Precios",
      product_availability: "Disponibilidad sujeta a existencias",
      price_changes: "Los precios pueden cambiar sin previo aviso",
      product_accuracy: "Nos esforzamos por la precisión en descripciones",
      order_process_title: "Proceso de Pedido",
      order_confirmation: "Confirmación de pedido por email",
      order_acceptance: "Nos reservamos el derecho de aceptar o rechazar pedidos",
      payment_processing: "Procesamiento de pago seguro",
      intellectual_property_title: "Propiedad Intelectual",
      intellectual_property_text: "Todas las marcas comerciales, logos y contenido pertenecen a GOSTED.",
      limitation_liability_title: "Limitación de Responsabilidad",
      limitation_liability_text: "GOSTED no será responsable de daños indirectos o consecuenciales.",
      governing_law_title: "Ley Aplicable",
      governing_law_text: "Estos términos se rigen por las leyes españolas."
    },
    en: {
      halloween_banner: "🎃 Halloween Event: The 'Stay Unseen' Collection — Available Until October 31",
      nav_home: "Home",
      nav_collection: "Collection",
      nav_about: "About",
      nav_contact: "Contact",
      hero_button1: "Explore the Collection",
      hero_button2: "Join the Movement",
      event_text: "The unseen rise this Halloween.",
      explore_button: "Explore the Collection",
      collection_title: "Stay Unseen Collection",
      collection_desc: "Premium limited Halloween edition collection",
      view_product: "View Product",
      add_to_cart: "Add to Cart",
      material_label: "Material",
      fit_label: "Fit",
      made_in: "Origin",
      sizes_label: "Sizes",
      stock_label: "Available",
      storytelling: "Move in silence. Stay unseen.",
      about_title: "About GOSTED",
      about_text: "Born in the shadows of the city. GOSTED blends minimalism and rebellion — crafted for those who move unseen.",
      about_story: "Founded by three friends in 2022, with a commitment to create affordable quality streetwear. Everyone deserves to express their identity with confidence, regardless of their budget.",
      about_mission_title: "Our Mission",
      about_mission_quote: "Everyone deserves to express their identity with confidence.",
      about_mission_text: "We blend minimalism and rebellion, crafting pieces for those who understand that true style comes from within. GOSTED isn't just clothing — it's a mindset, a movement for the unseen.",
      newsletter_text: "Join the unseen.",
      subscribe_button: "Subscribe",
      email_placeholder: "Your email",
      no_results: "No products found matching your filters.",
      try_different_filters: "Try adjusting your filters.",
      footer_shop: "Shop",
      footer_support: "Support",
      footer_social: "Social",
      footer_legal: "Legal",
      footer_collection: "Stay Unseen Collection",
      footer_new_arrivals: "New Arrivals",
      footer_all_products: "All Products",
      footer_faq: "FAQ",
      footer_shipping: "Shipping & Returns",
      footer_size_guide: "Size Guide",
      footer_contact: "Contact Us",
      footer_privacy: "Privacy Policy",
      footer_terms: "Terms & Conditions",
      footer_refund: "Refund Policy",
      cart_title: "Shopping Cart",
      cart_subtotal: "Subtotal",
      cart_total: "Total",
      cart_quantity: "Quantity",
      cart_remove: "Remove",
      cart_empty: "Your cart is empty",
      cart_checkout: "Checkout",
      cart_free_shipping: "Free shipping on orders over €100",
      contact_title: "Contact",
      contact_info: "Get in touch with us:",
      contact_name: "Name",
      contact_email: "Email",
      contact_message: "Message",
      contact_send: "Send Message",
      error_404: "You got lost in the shadows",
      return_home: "Return home",
      days: "days",
      hours: "hours",
      minutes: "minutes",
      seconds: "seconds",
      product_details_title: "Technical Details",
      stock_left: "left in stock",
      size_label: "Size:",
      recommendations_title: "You might also like",
      size_required: "Please select a size",
      added_to_cart: "added to cart!",
      newsletter_success: "Thanks for subscribing!",
      message_sent: "Message sent! We'll get back to you soon.",
      empty_cart_error: "Your cart is empty",
      faq_title: "Frequently Asked Questions",
      faq_q1: "What is the Stay Unseen Collection?",
      faq_a1: "The Stay Unseen Collection is our premium limited Halloween edition line. Inspired by nocturnal urban culture, it combines dark minimalism with unique streetwear elements. Only available until October 31st.",
      faq_q2: "How do I choose the right size?",
      faq_a2: "Check our detailed size guide. Our garments have a regular fit, but if you prefer a looser fit, consider sizing up. You can also use our personalized size assistant.",
      faq_q3: "How much does shipping cost?",
      faq_a3: "We offer free shipping on orders over €100. For smaller orders, standard shipping costs €5 (3-5 days) and express €15 (1-2 days). All deliveries include tracking number.",
      faq_q4: "What's the return policy?",
      faq_a4: "You have 30 days from delivery to return any item. Products must be unworn, unwashed and with all tags attached. Returns within the EU are free.",
      faq_q5: "What material are the garments made from?",
      faq_a5: "We use 100% high-quality organic cotton for our tees and premium cotton-polyester blends for hoodies and zippers. All our garments are pre-shrunk and dyed with fade-resistant dyes.",
      faq_q6: "Do you ship internationally?",
      faq_a6: "Yes, we ship worldwide. International shipping times and costs vary by destination. Orders outside the EU may be subject to local duties and taxes.",
      faq_q7: "How can I track my order?",
      faq_a7: "Once your order is processed, you'll receive a confirmation email with your tracking number. You can track your shipment directly from the link included in the email.",
      faq_q8: "What payment methods do you accept?",
      faq_a8: "We accept credit/debit cards (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers. All payments are processed securely.",
      size_guide_title: "Size Guide",
      size_assistant_title: "Size Assistant",
      size_assistant_desc: "Answer these questions to get a personalized recommendation",
      height_label: "Height (cm)",
      weight_label: "Weight (kg)",
      fit_preference_label: "Preferred fit",
      product_type_label: "Product type",
      select_fit: "Select fit",
      fit_tight: "Tight",
      fit_regular: "Regular",
      fit_loose: "Loose",
      select_product: "Select product",
      product_tee: "Tee",
      product_hoodie: "Hoodie",
      product_zipper: "Zipper",
      get_recommendation: "Get Recommendation",
      recommendation_title: "Recommendation",
      size_charts_title: "Size Charts",
      tee_chart_title: "Tees (Stay Unseen Tee)",
      hoodie_chart_title: "Hoodies (Stay Unseen Hoodie)",
      zipper_chart_title: "Zippers (Stay Unseen Zipper)",
      size_header: "Size",
      chest_header: "Chest (cm)",
      length_header: "Length (cm)",
      sleeve_header: "Sleeve (cm)",
      shoulder_header: "Shoulder (cm)",
      how_to_measure_title: "How to Measure",
      chest_measure: "Chest",
      chest_measure_desc: "Measure around the widest part of the chest",
      length_measure: "Length",
      length_measure_desc: "From shoulder to bottom hem",
      sleeve_measure: "Sleeve",
      sleeve_measure_desc: "From shoulder to cuff",
      shoulder_measure: "Shoulder",
      shoulder_measure_desc: "From shoulder to shoulder",
      shipping_returns_title: "Shipping & Returns",
      shipping_section_title: "Shipping",
      free_shipping_info: "Free shipping on orders over €100",
      standard_shipping_info: "Standard shipping: 3-5 business days (€5)",
      express_shipping_info: "Express shipping: 1-2 business days (€15)",
      international_shipping_info: "International shipping available",
      tracking_info: "Tracking number provided",
      returns_section_title: "Returns",
      return_period_info: "30-day return policy from delivery date",
      return_condition_info: "Items must be unworn, unwashed, with tags attached",
      return_packaging_info: "Items must be in original packaging",
      return_shipping_info: "Free returns within EU",
      how_to_return_title: "How to return",
      return_step_1: "Email hello@gosted.com with order number",
      return_step_2: "We send return label",
      return_step_3: "Package items securely",
      return_step_4: "Drop at post office",
      return_step_5: "Refund processed within 7-14 days after receiving return",
      exchanges_title: "Exchanges",
      exchanges_info: "Contact us for exchanges. Subject to availability.",
      non_returnable_title: "Non-Returnable Items",
      final_sale_items: "Final sale items",
      no_tags_items: "Items without tags",
      worn_damaged_items: "Worn or damaged items",
      privacy_policy_title: "Privacy Policy",
      privacy_intro: "At GOSTED, we protect your privacy and personal data.",
      info_collection_title: "Information We Collect",
      personal_info: "Personal information (name, email, address)",
      payment_info: "Payment information",
      usage_info: "Website usage information",
      info_usage_title: "How We Use Your Information",
      process_orders: "Process orders",
      improve_service: "Improve our service",
      marketing_communications: "Marketing communications (with consent)",
      data_security_title: "Data Security",
      security_measures: "We implement security measures to protect your personal data.",
      user_rights_title: "Your Rights",
      access_right: "Right to access your data",
      deletion_right: "Right to deletion",
      correction_right: "Right to correction",
      contact_privacy_title: "Contact",
      privacy_contact_info: "For privacy inquiries: hello@gosted.com",
      terms_conditions_title: "Terms & Conditions",
      acceptance_terms_title: "Acceptance of Terms",
      acceptance_terms_text: "By using our website, you accept these terms and conditions.",
      products_pricing_title: "Products and Pricing",
      product_availability: "Availability subject to stock",
      price_changes: "Prices may change without notice",
      product_accuracy: "We strive for accuracy in descriptions",
      order_process_title: "Order Process",
      order_confirmation: "Order confirmation via email",
      order_acceptance: "We reserve the right to accept or decline orders",
      payment_processing: "Secure payment processing",
      intellectual_property_title: "Intellectual Property",
      intellectual_property_text: "All trademarks, logos and content belong to GOSTED.",
      limitation_liability_title: "Limitation of Liability",
      limitation_liability_text: "GOSTED shall not be liable for indirect or consequential damages.",
      governing_law_title: "Governing Law",
      governing_law_text: "These terms are governed by Spanish law."
    },
    fr: {
      halloween_banner: "🎃 Événement Halloween: La Collection 'Stay Unseen' — Disponible Jusqu'au 31 Octobre",
      nav_home: "Accueil",
      nav_collection: "Collection",
      nav_about: "À Propos",
      nav_contact: "Contact",
      hero_button1: "Explorez la Collection",
      hero_button2: "Rejoignez le Mouvement",
      event_text: "Les invisibles se lèvent ce Halloween.",
      explore_button: "Explorez la Collection",
      collection_title: "Collection Stay Unseen",
      collection_desc: "Collection premium édition limitée Halloween",
      view_product: "Voir le Produit",
      add_to_cart: "Ajouter au Panier",
      material_label: "Matériau",
      fit_label: "Coupe",
      made_in: "Origine",
      sizes_label: "Tailles",
      stock_label: "Disponibles",
      storytelling: "Bougez en silence. Restez invisible.",
      about_title: "À Propos de GOSTED",
      about_text: "Né dans l'ombre de la ville. GOSTED mélange minimalisme et rébellion — conçu pour ceux qui bougent invisibles.",
      about_story: "Fondé par trois amis en 2022, avec l'engagement de créer des vêtements de rue abordables et de qualité.",
      about_mission_title: "Notre Mission",
      about_mission_quote: "Tout le monde mérite d'exprimer son identité avec confiance.",
      about_mission_text: "Nous mélangeons minimalisme et rébellion...",
      newsletter_text: "Rejoignez les invisibles.",
      subscribe_button: "S'abonner",
      email_placeholder: "Votre email",
      no_results: "Aucun produit trouvé correspondant à vos filtres.",
      try_different_filters: "Essayez d'ajuster vos filtres.",
      footer_shop: "Boutique",
      footer_support: "Support",
      footer_social: "Social",
      footer_legal: "Légal",
      footer_collection: "Collection Stay Unseen",
      footer_new_arrivals: "Nouveautés",
      footer_all_products: "Tous les Produits",
      footer_faq: "FAQ",
      footer_shipping: "Livraison et Retours",
      footer_size_guide: "Guide des Tailles",
      footer_contact: "Contactez-nous",
      footer_privacy: "Politique de Confidentialité",
      footer_terms: "Conditions Générales",
      footer_refund: "Politique de Remboursement",
      cart_title: "Panier d'Achat",
      cart_subtotal: "Sous-total",
      cart_total: "Total",
      cart_quantity: "Quantité",
      cart_remove: "Retirer",
      cart_empty: "Votre panier est vide",
      cart_checkout: "Passer la commande",
      cart_free_shipping: "Livraison gratuite à partir de €100",
      contact_title: "Contact",
      contact_info: "Contactez-nous :",
      contact_name: "Nom",
      contact_email: "Email",
      contact_message: "Message",
      contact_send: "Envoyer le Message",
      error_404: "Vous vous êtes perdu dans l'ombre",
      return_home: "Retour à l'accueil",
      days: "jours",
      hours: "heures",
      minutes: "minutos",
      seconds: "secondes",
      product_details_title: "Détails Techniques",
      stock_left: "restants en stock",
      size_label: "Taille :",
      recommendations_title: "Vous aimerez aussi",
      size_required: "Veuillez sélectionner une taille",
      added_to_cart: "ajouté au panier!",
      newsletter_success: "Merci de vous être abonné!",
      message_sent: "Message envoyé!",
      empty_cart_error: "Votre panier est vide",
      faq_title: "Questions Fréquentes",
      faq_q1: "Qu'est-ce que la Collection Stay Unseen ?",
      faq_a1: "La Collection Stay Unseen est notre ligne premium en édition limitée pour Halloween. Inspirée par la culture urbaine nocturne, elle combine minimalisme sombre et éléments streetwear uniques. Disponible seulement jusqu'au 31 octobre.",
      faq_q2: "Comment choisir ma bonne taille ?",
      faq_a2: "Consultez notre guide des tailles détaillé. Nos vêtements ont une coupe régulière, mais si vous préférez une coupe plus ample, envisagez une taille supérieure. Vous pouvez aussi utiliser notre assistant personnalisé de tailles.",
      faq_q3: "Combien coûte la livraison ?",
      faq_a3: "Nous offrons la livraison gratuite pour les commandes supérieures à 100€. Pour les commandes inférieures, la livraison standard coûte 5€ (3-5 jours) et l'express 15€ (1-2 jours). Toutes les livraisons incluent un numéro de suivi.",
      faq_q4: "Quelle est la politique de retour ?",
      faq_a4: "Vous avez 30 jours à partir de la livraison pour retourner tout article. Les produits doivent être non portés, non lavés et avec toutes les étiquettes. Les retours dans l'UE sont gratuits.",
      faq_q5: "De quel matériau sont faits les vêtements ?",
      faq_a5: "Nous utilisons du coton 100% biologique de haute qualité pour nos t-shirts et des mélanges premium coton-polyester pour les sweats et zippers. Tous nos vêtements sont pré-rétrécis et teints avec des teintures résistantes.",
      faq_q6: "Livrez-vous à l'international ?",
      faq_a6: "Oui, nous livrons dans le monde entier. Les délais et coûts de livraison internationale varient selon la destination. Les commandes hors UE peuvent être sujettes aux droits et taxes locales.",
      faq_q7: "Comment puis-je suivre ma commande ?",
      faq_a7: "Une fois votre commande traitée, vous recevrez un email de confirmation avec votre numéro de suivi. Vous pouvez suivre votre envoi directement depuis le lien inclus dans l'email.",
      faq_q8: "Quels moyens de paiement acceptez-vous ?",
      faq_a8: "Nous acceptons les cartes de crédit/débit (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay et virements bancaires. Tous les paiements sont traités de manière sécurisée.",
      size_guide_title: "Guide des Tailles",
      size_assistant_title: "Assistant Tailles",
      size_assistant_desc: "Répondez à ces questions...",
      height_label: "Taille (cm)",
      weight_label: "Poids (kg)",
      fit_preference_label: "Ajustement préféré",
      product_type_label: "Type de produit",
      select_fit: "Sélectionnez l'ajustement",
      fit_tight: "Serré",
      fit_regular: "Régulier",
      fit_loose: "Ample",
      select_product: "Sélectionnez le produit",
      product_tee: "T-shirt",
      product_hoodie: "Sweat à capuche",
      product_zipper: "Zippé",
      get_recommendation: "Obtenir une Recommandation",
      recommendation_title: "Recommandation",
      size_charts_title: "Tableaux des Tailles",
      tee_chart_title: "T-shirts (Stay Unseen Tee)",
      hoodie_chart_title: "Sweats (Stay Unseen Hoodie)",
      zipper_chart_title: "Zippés (Stay Unseen Zipper)",
      size_header: "Taille",
      chest_header: "Poitrine (cm)",
      length_header: "Longueur (cm)",
      sleeve_header: "Manche (cm)",
      shoulder_header: "Épaule (cm)",
      how_to_measure_title: "Comment Mesurer",
      chest_measure: "Poitrine",
      chest_measure_desc: "Mesurez autour de la partie la plus large de la poitrine",
      length_measure: "Longueur",
      length_measure_desc: "De l'épaule jusqu'au bord inférieur",
      sleeve_measure: "Manche",
      sleeve_measure_desc: "De l'épaule jusqu'au poignet",
      shoulder_measure: "Épaule",
      shoulder_measure_desc: "D'épaule à épaule",
      shipping_returns_title: "Livraison et Retours",
      shipping_section_title: "Livraison",
      free_shipping_info: "Livraison gratuite sur les commandes de plus de 100€",
      standard_shipping_info: "Livraison standard: 3-5 jours ouvrables (5€)",
      express_shipping_info: "Livraison express: 1-2 jours ouvrables (15€)",
      international_shipping_info: "Livraison internationale disponible",
      tracking_info: "Numéro de suivi fourni",
      returns_section_title: "Retours",
      return_period_info: "Politique de retour de 30 jours",
      return_condition_info: "Articles non portés, non lavés, avec étiquettes",
      return_packaging_info: "Dans l'emballage d'origine",
      return_shipping_info: "Retours gratuits dans l'UE",
      how_to_return_title: "Comment retourner",
      return_step_1: "Email hello@gosted.com...",
      return_step_2: "Étiquette de retour",
      return_step_3: "Emballez",
      return_step_4: "Déposez",
      return_step_5: "Remboursement 7-14 jours",
      exchanges_title: "Échanges",
      exchanges_info: "Contactez-nous pour les échanges.",
      non_returnable_title: "Articles Non Retournables",
      final_sale_items: "Articles en vente finale",
      no_tags_items: "Articles sans étiquettes",
      worn_damaged_items: "Articles portés ou endommagés",
      privacy_policy_title: "Politique de Confidentialité",
      privacy_intro: "Chez GOSTED, nous protégeons votre vie privée.",
      info_collection_title: "Informations que Nous Collectons",
      personal_info: "Informations personnelles",
      payment_info: "Informations de paiement",
      usage_info: "Informations d'utilisation",
      info_usage_title: "Comment Nous Utilisons Vos Informations",
      process_orders: "Traiter les commandes",
      improve_service: "Améliorer notre service",
      marketing_communications: "Communications marketing",
      data_security_title: "Sécurité des Données",
      security_measures: "Mesures de sécurité",
      user_rights_title: "Vos Droits",
      access_right: "Droit d'accès",
      deletion_right: "Droit de suppression",
      correction_right: "Droit de rectification",
      contact_privacy_title: "Contact",
      privacy_contact_info: "hello@gosted.com",
      terms_conditions_title: "Conditions Générales",
      acceptance_terms_title: "Acceptation des Conditions",
      acceptance_terms_text: "En utilisant notre site web, vous acceptez...",
      products_pricing_title: "Produits et Prix",
      product_availability: "Disponibilité sous réserve de stock",
      price_changes: "Prix sujets à modification",
      product_accuracy: "Descriptions précises",
      order_process_title: "Processus de Commande",
      order_confirmation: "Confirmation par email",
      order_acceptance: "Droit d'accepter/refuser",
      payment_processing: "Paiement sécurisé",
      intellectual_property_title: "Propriété Intellectuelle",
      intellectual_property_text: "Marques et contenus appartiennent à GOSTED.",
      limitation_liability_title: "Limitation de Responsabilité",
      limitation_liability_text: "Pas responsable des dommages indirects.",
      governing_law_title: "Droit Applicable",
      governing_law_text: "Droit espagnol."
    },
    de: {
      halloween_banner: "🎃 Halloween Event: Die 'Stay Unseen' Kollektion — Verfügbar Bis 31. Oktober",
      nav_home: "Start",
      nav_collection: "Kollektion",
      nav_about: "Über Uns",
      nav_contact: "Kontakt",
      hero_button1: "Kollektion Entdecken",
      hero_button2: "Teil der Bewegung Werden",
      event_text: "Die Unsichtbaren erheben sich zu Halloween.",
      explore_button: "Kollektion Entdecken",
      collection_title: "Stay Unseen Kollektion",
      collection_desc: "Premium limitierte Halloween Edition Kollektion",
      view_product: "Produkt Ansehen",
      add_to_cart: "In den Warenkorb",
      material_label: "Material",
      fit_label: "Passform",
      made_in: "Herkunft",
      sizes_label: "Größen",
      stock_label: "Verfügbar",
      storytelling: "Bewege dich lautlos. Bleib unsichtbar.",
      about_title: "Über GOSTED",
      about_text: "Geboren im Schatten der Stadt...",
      about_story: "2022 von drei Freunden gegründet...",
      about_mission_title: "Unsere Mission",
      about_mission_quote: "Jeder verdient es...",
      about_mission_text: "Wir verbinden Minimalismus...",
      newsletter_text: "Trete den Unsichtbaren bei.",
      subscribe_button: "Abonnieren",
      email_placeholder: "Deine E-Mail",
      no_results: "Keine Produkte gefunden",
      try_different_filters: "Filter anpassen",
      footer_shop: "Shop",
      footer_support: "Support",
      footer_social: "Sozial",
      footer_legal: "Rechtliches",
      footer_collection: "Stay Unseen Kollektion",
      footer_new_arrivals: "Neuankömmlinge",
      footer_all_products: "Alle Produkte",
      footer_faq: "FAQ",
      footer_shipping: "Versand & Rücksendungen",
      footer_size_guide: "Größenratgeber",
      footer_contact: "Kontaktieren Sie uns",
      footer_privacy: "Datenschutzrichtlinie",
      footer_terms: "Geschäftsbedingungen",
      footer_refund: "Rückerstattungsrichtlinie",
      cart_title: "Warenkorb",
      cart_subtotal: "Zwischensumme",
      cart_total: "Gesamt",
      cart_quantity: "Menge",
      cart_remove: "Entfernen",
      cart_empty: "Ihr Warenkorb ist leer",
      cart_checkout: "Zur Kasse",
      cart_free_shipping: "Kostenloser Versand ab €100",
      contact_title: "Kontakt",
      contact_info: "Setzen Sie sich mit uns in Verbindung:",
      contact_name: "Name",
      contact_email: "E-Mail",
      contact_message: "Nachricht",
      contact_send: "Nachricht senden",
      error_404: "Du hast dich im Schatten verlaufen",
      return_home: "Zurück zur Startseite",
      days: "Tage",
      hours: "Stunden",
      minutes: "Minuten",
      seconds: "Sekunden",
      product_details_title: "Technische Details",
      stock_left: "auf Lager",
      size_label: "Größe:",
      recommendations_title: "Das könnte Ihnen auch gefallen",
      size_required: "Bitte wählen Sie eine Größe",
      added_to_cart: "in den Warenkorb gelegt!",
      newsletter_success: "Danke fürs Abonnieren!",
      message_sent: "Nachricht gesendet!",
      empty_cart_error: "Ihr Warenkorb ist leer",
      faq_title: "Häufig Gestellte Fragen",
      faq_q1: "Was ist die Stay Unseen Kollektion?",
      faq_a1: "Die Stay Unseen Kollektion ist unsere Premium-limitierte Halloween-Edition. Inspiriert von nächtlicher Stadtkultur kombiniert sie dunklen Minimalismus mit einzigartigen Streetwear-Elementen. Nur bis 31. Oktober verfügbar.",
      faq_q2: "Wie wähle ich die richtige Größe?",
      faq_a2: "Schauen Sie in unseren detaillierten Größenleitfaden. Unsere Kleidung hat einen regulären Schnitt, aber wenn Sie eine lockere Passform bevorzugen, wählen Sie eine Nummer größer. Sie können auch unseren personalisierten Größenassistenten nutzen.",
      faq_q3: "Wie viel kostet der Versand?",
      faq_a3: "Wir bieten kostenlosen Versand für Bestellungen über 100€. Für kleinere Bestellungen kostet Standardversand 5€ (3-5 Tage) und Express 15€ (1-2 Tage). Alle Lieferungen enthalten eine Sendungsverfolgungsnummer.",
      faq_q4: "Wie ist die Rückgaberichtlinie?",
      faq_a4: "Sie haben 30 Tage ab Lieferung Zeit, jegliche Artikel zurückzusenden. Produkte müssen ungetragen, ungewaschen und mit allen Etiketten sein. Rückgaben innerhalb der EU sind kostenlos.",
      faq_q5: "Aus welchem Material sind die Kleidungsstücke?",
      faq_a5: "Wir verwenden 100% hochwertigen Bio-Baumwoll für unsere T-Shirts und Premium Baumwoll-Polyester-Mischungen für Hoodies und Zipper. Alle unsere Kleidungsstücke sind vorgeschrumpft und mit farbechten Farbstoffen gefärbt.",
      faq_q6: "Versenden Sie international?",
      faq_a6: "Ja, wir versenden weltweit. Internationale Versandzeiten und -kosten variieren je nach Zielort. Bestellungen außerhalb der EU können örtlichen Zöllen und Steuern unterliegen.",
      faq_q7: "Wie kann ich meine Bestellung verfolgen?",
      faq_a7: "Sobald Ihre Bestellung bearbeitet wurde, erhalten Sie eine Bestätigungs-E-Mail mit Ihrer Sendungsverfolgungsnummer. Sie können Ihre Sendung direkt über den in der E-Mail enthaltenen Link verfolgen.",
      faq_q8: "Welche Zahlungsmethoden akzeptieren Sie?",
      faq_a8: "Wir akzeptieren Kredit-/Debitkarten (Visa, Mastercard, American Express), PayPal, Apple Pay, Google Pay und Banküberweisungen. Alle Zahlungen werden sicher verarbeitet.",
      size_guide_title: "Größenleitfaden",
      size_assistant_title: "Größen-Assistent",
      size_assistant_desc: "Beantworten Sie diese Fragen...",
      height_label: "Größe (cm)",
      weight_label: "Gewicht (kg)",
      fit_preference_label: "Bevorzugte Passform",
      product_type_label: "Produkttyp",
      select_fit: "Passform wählen",
      fit_tight: "Eng",
      fit_regular: "Normal",
      fit_loose: "Locker",
      select_product: "Produkt wählen",
      product_tee: "T-Shirt",
      product_hoodie: "Hoodie",
      product_zipper: "Zipper",
      get_recommendation: "Empfehlung erhalten",
      recommendation_title: "Empfehlung",
      size_charts_title: "Größentabellen",
      tee_chart_title: "T-Shirts (Stay Unseen Tee)",
      hoodie_chart_title: "Hoodies (Stay Unseen Hoodie)",
      zipper_chart_title: "Zipper (Stay Unseen Zipper)",
      size_header: "Größe",
      chest_header: "Brust (cm)",
      length_header: "Länge (cm)",
      sleeve_header: "Ärmel (cm)",
      shoulder_header: "Schulter (cm)",
      how_to_measure_title: "So messen Sie",
      chest_measure: "Brust",
      chest_measure_desc: "Messen Sie um den breitesten Teil der Brust",
      length_measure: "Länge",
      length_measure_desc: "Von der Schulter bis zum unteren Saum",
      sleeve_measure: "Ärmel",
      sleeve_measure_desc: "Von der Schulter bis zur Manschette",
      shoulder_measure: "Schulter",
      shoulder_measure_desc: "Von Schulter zu Schulter",
      shipping_returns_title: "Versand & Rückgaben",
      shipping_section_title: "Versand",
      free_shipping_info: "Kostenloser Versand ab 100€",
      standard_shipping_info: "Standardversand: 3-5 Werktage (5€)",
      express_shipping_info: "Expressversand: 1-2 Werktage (15€)",
      international_shipping_info: "Internationaler Versand verfügbar",
      tracking_info: "Tracking-Nummer bereitgestellt",
      returns_section_title: "Rückgaben",
      return_period_info: "30-tägige Rückgaberichtlinie",
      return_condition_info: "Ungetragen, ungewaschen, mit Etiketten",
      return_packaging_info: "In Originalverpackung",
      return_shipping_info: "Kostenlose Rückgaben innerhalb der EU",
      how_to_return_title: "So geben Sie zurück",
      return_step_1: "E-Mail an hello@gosted.com",
      return_step_2: "Rückgabe-Etikett",
      return_step_3: "Sicher verpacken",
      return_step_4: "Bei der Post abgeben",
      return_step_5: "Rückerstattung 7-14 Tage",
      exchanges_title: "Umtausch",
      exchanges_info: "Kontaktieren Sie uns",
      non_returnable_title: "Nicht Rückgabefähige Artikel",
      final_sale_items: "Schlüssverkaufs-Artikel",
      no_tags_items: "Artikel ohne Etiketten",
      worn_damaged_items: "Getragene oder beschädigte Artikel",
      privacy_policy_title: "Datenschutzrichtlinie",
      privacy_intro: "Bei GOSTED schützen wir Ihre Privatsphäre.",
      info_collection_title: "Informationen, die wir sammeln",
      personal_info: "Persönliche Informationen",
      payment_info: "Zahlungsinformationen",
      usage_info: "Website-Nutzungsinformationen",
      info_usage_title: "Wie wir Ihre Informationen verwenden",
      process_orders: "Bestellungen bearbeiten",
      improve_service: "Service verbessern",
      marketing_communications: "Marketing-Kommunikation",
      data_security_title: "Datensicherheit",
      security_measures: "Sicherheitsmaßnahmen",
      user_rights_title: "Ihre Rechte",
      access_right: "Recht auf Zugang",
      deletion_right: "Recht auf Löschung",
      correction_right: "Recht auf Berichtigung",
      contact_privacy_title: "Kontakt",
      privacy_contact_info: "hello@gosted.com",
      terms_conditions_title: "Geschäftsbedingungen",
      acceptance_terms_title: "Annahme der Bedingungen",
      acceptance_terms_text: "Durch die Nutzung unserer Website akzeptieren Sie...",
      products_pricing_title: "Produkte und Preise",
      product_availability: "Verfügbarkeit vorbehaltlich Lagerbestand",
      price_changes: "Preise können geändert werden",
      product_accuracy: "Wir bemühen uns um Genauigkeit",
      order_process_title: "Bestellvorgang",
      order_confirmation: "Bestellbestätigung",
      order_acceptance: "Recht auf Annahme/Ablehnung",
      payment_processing: "Sichere Zahlungsabwicklung",
      intellectual_property_title: "Geistiges Eigentum",
      intellectual_property_text: "Marken/Logos gehören GOSTED.",
      limitation_liability_title: "Haftungsbeschränkung",
      limitation_liability_text: "Keine Haftung für Folgeschäden.",
      governing_law_title: "Anwendbares Recht",
      governing_law_text: "Spanisches Recht."
    },
    zh: {
      halloween_banner: "🎃 万圣节活动：'Stay Unseen' 系列 — 10月31日前限时供应",
      nav_home: "主页",
      nav_collection: "系列",
      nav_about: "关于",
      nav_contact: "联系",
      hero_button1: "探索系列",
      hero_button2: "加入行动",
      event_text: "这个万圣节，隐形者崛起。",
      explore_button: "探索系列",
      collection_title: "Stay Unseen 系列",
      collection_desc: "高端限量万圣节版本系列",
      view_product: "查看产品",
      add_to_cart: "加入购物车",
      material_label: "材质",
      fit_label: "版型",
      made_in: "产地",
      sizes_label: "尺码",
      stock_label: "可用",
      storytelling: "静默前行。保持隐形。",
      about_title: "关于 GOSTED",
      about_text: "诞生于城市的阴影中。GOSTED融合极简主义和叛逆精神。",
      about_story: "由三位朋友于2022年创立...",
      about_mission_title: "我们的使命",
      about_mission_quote: "每个人都应该自信地表达自己的身份。",
      about_mission_text: "我们融合极简主义和叛逆精神...",
      newsletter_text: "加入无形人。",
      subscribe_button: "订阅",
      email_placeholder: "你的邮箱",
      no_results: "未找到符合您筛选条件的产品。",
      try_different_filters: "尝试调整您的筛选条件。",
      footer_shop: "商店",
      footer_support: "支持",
      footer_social: "社交",
      footer_legal: "法律",
      footer_collection: "Stay Unseen系列",
      footer_new_arrivals: "新品上市",
      footer_all_products: "所有产品",
      footer_faq: "常见问题",
      footer_shipping: "配送与退货",
      footer_size_guide: "尺码指南",
      footer_contact: "联系我们",
      footer_privacy: "隐私政策",
      footer_terms: "条款与条件",
      footer_refund: "退款政策",
      cart_title: "购物车",
      cart_subtotal: "小计",
      cart_total: "总计",
      cart_quantity: "数量",
      cart_remove: "移除",
      cart_empty: "您的购物车是空的",
      cart_checkout: "结账",
      cart_free_shipping: "超过€100免费配送",
      contact_title: "联系",
      contact_info: "与我们取得联系：",
      contact_name: "姓名",
      contact_email: "邮箱",
      contact_message: "消息",
      contact_send: "发送消息",
      error_404: "你在阴影中迷失了",
      return_home: "返回主页",
      days: "天",
      hours: "小时",
      minutes: "分钟",
      seconds: "秒",
      product_details_title: "技术详情",
      stock_left: "库存余量",
      size_label: "尺码：",
      recommendations_title: "您可能喜欢",
      size_required: "请选择尺码",
      added_to_cart: "已添加到购物车！",
      newsletter_success: "谢谢订阅！",
      message_sent: "消息已发送！",
      empty_cart_error: "您的购物车是空的",
      faq_title: "常见问题",
      faq_q1: "什么是 Stay Unseen 系列？",
      faq_a1: "Stay Unseen 系列是我们的万圣节限量版高端产品线。灵感来自夜间都市文化，结合了暗黑极简主义和独特的街头服饰元素。仅在10月31日前有售。",
      faq_q2: "如何选择合适的尺码？",
      faq_a2: "请查看我们详细的尺码指南。我们的服装采用常规版型，但如果你喜欢宽松的穿着感，可以考虑选择大一码。你也可以使用我们的个性化尺码助手。",
      faq_q3: "运费是多少？",
      faq_a3: "超过€100的订单享受免费送货。较小订单的标准运费为€5（3-5天），快递为€15（1-2天）。所有配送都包含跟踪号码。",
      faq_q4: "退货政策是什么？",
      faq_a4: "从收货之日起你有30天时间退回任何商品。产品必须未穿过、未洗过且保留所有标签。欧盟内退货免费。",
      faq_q5: "服装是什么材质制成的？",
      faq_a5: "我们的T恤使用100%高品质有机棉，连帽衫和拉链衫使用优质棉聚酯混纺面料。我们的所有服装都经过预缩处理，使用抗褪色染料染色。",
      faq_q6: "你们提供国际配送吗？",
      faq_a6: "是的，我们提供全球配送。国际运费和时间因目的地而异。欧盟外的订单可能需要缴纳当地关税和税费。",
      faq_q7: "如何跟踪我的订单？",
      faq_a7: "订单处理后，你将收到包含跟踪号码的确认邮件。你可以通过邮件中的链接直接跟踪你的包裹。",
      faq_q8: "你们接受哪些支付方式？",
      faq_a8: "我们接受信用卡/借记卡（Visa、Mastercard、American Express）、PayPal、Apple Pay、Google Pay和银行转账。所有支付都经过安全处理。",
      size_guide_title: "尺码指南",
      size_assistant_title: "尺码助手",
      size_assistant_desc: "回答这些问题获取个性化推荐",
      height_label: "身高 (cm)",
      weight_label: "体重 (kg)",
      fit_preference_label: "合身偏好",
      product_type_label: "产品类型",
      select_fit: "选择合身度",
      fit_tight: "修身",
      fit_regular: "常规",
      fit_loose: "宽松",
      select_product: "选择产品",
      product_tee: "T恤",
      product_hoodie: "连帽衫",
      product_zipper: "拉链衫",
      get_recommendation: "获取推荐",
      recommendation_title: "推荐",
      size_charts_title: "尺码表",
      tee_chart_title: "T恤 (Stay Unseen Tee)",
      hoodie_chart_title: "连帽衫 (Stay Unseen Hoodie)",
      zipper_chart_title: "拉链衫 (Stay Unseen Zipper)",
      size_header: "尺码",
      chest_header: "胸围 (cm)",
      length_header: "衣长 (cm)",
      sleeve_header: "袖长 (cm)",
      shoulder_header: "肩宽 (cm)",
      how_to_measure_title: "如何测量",
      chest_measure: "胸围",
      chest_measure_desc: "绕胸部最宽处测量",
      length_measure: "衣长",
      length_measure_desc: "从肩部到下摆",
      sleeve_measure: "袖长",
      sleeve_measure_desc: "从肩部到袖口",
      shoulder_measure: "肩宽",
      shoulder_measure_desc: "从一侧肩部到另一侧",
      shipping_returns_title: "配送与退货",
      shipping_section_title: "配送",
      free_shipping_info: "超过100€免费配送",
      standard_shipping_info: "标准配送：3-5个工作日（5€）",
      express_shipping_info: "快速配送：1-2个工作日（15€）",
      international_shipping_info: "提供国际配送",
      tracking_info: "提供追踪号码",
      returns_section_title: "退货",
      return_period_info: "从送达日起30天退货政策",
      return_condition_info: "未穿过、未清洗、带有标签",
      return_packaging_info: "原始包装",
      return_shipping_info: "欧盟内免费退货",
      how_to_return_title: "如何退货",
      return_step_1: "发送邮件至hello@gosted.com",
      return_step_2: "发送退货标签",
      return_step_3: "安全包装",
      return_step_4: "邮局投递",
      return_step_5: "7-14天退款",
      exchanges_title: "换货",
      exchanges_info: "联系我们进行换货",
      non_returnable_title: "不可退还商品",
      final_sale_items: "特价商品",
      no_tags_items: "无标签商品",
      worn_damaged_items: "已穿过或损坏的商品",
      privacy_policy_title: "隐私政策",
      privacy_intro: "在GOSTED，我们保护您的隐私。",
      info_collection_title: "我们收集的信息",
      personal_info: "个人信息",
      payment_info: "支付信息",
      usage_info: "网站使用信息",
      info_usage_title: "我们如何使用您的信息",
      process_orders: "处理订单",
      improve_service: "改善服务",
      marketing_communications: "营销传播",
      data_security_title: "数据安全",
      security_measures: "安全措施",
      user_rights_title: "您的权利",
      access_right: "访问权",
      deletion_right: "删除权",
      correction_right: "更正权",
      contact_privacy_title: "联系方式",
      privacy_contact_info: "hello@gosted.com",
      terms_conditions_title: "条款与条件",
      acceptance_terms_title: "接受条款",
      acceptance_terms_text: "使用我们的网站即表示您接受这些条款。",
      products_pricing_title: "产品和定价",
      product_availability: "供应取决于库存",
      price_changes: "价格可能更改",
      product_accuracy: "我们努力保证准确性",
      order_process_title: "订单流程",
      order_confirmation: "通过邮件确认订单",
      order_acceptance: "保留接受或拒绝订单的权利",
      payment_processing: "安全支付处理",
      intellectual_property_title: "知识产权",
      intellectual_property_text: "商标和内容归GOSTED所有。",
      limitation_liability_title: "责任限制",
      limitation_liability_text: "不承担间接或后果性损害责任。",
      governing_law_title: "适用法律",
      governing_law_text: "受西班牙法律管辖。"
    }
  };

  // ---------- Helpers ----------
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const tr = (key) => (translations[currentLanguage] && translations[currentLanguage][key]) || key;
  const fmt = (eur) => {
    const rate = currencyRates[currentCurrency] || 1;
    const sym = currencySymbols[currentCurrency] || "€";
    const v = Math.round(eur * rate * 100) / 100;
    return `${sym}${v.toFixed(2)}`;
  };

  // ---------- Core UI ----------
  function applyTranslations() {
    $$('[data-translate]').forEach(el => {
      const k = el.getAttribute('data-translate');
      if (!k) return;
      if (el.classList.contains('glitch-text')) el.setAttribute('data-text', tr(k));
      el.textContent = tr(k);
    });
    const langFlag = $('#current-flag');
    const langCode = $('#current-lang');
    if (langFlag) langFlag.textContent = currentLanguage === 'es' ? '🇪🇸' : '🇬🇧';
    if (langCode) langCode.textContent = currentLanguage.toUpperCase();
  }

  function refreshPrices() {
    $$('.product-card').forEach(card => {
      const base = parseFloat(card.getAttribute('data-price'));
      const priceEl = card.querySelector('.product-price');
      if (priceEl && !isNaN(base)) priceEl.textContent = fmt(base);
    });
    const pp = $('#product-price');
    if (pp && currentProduct) pp.textContent = fmt(currentProduct.price);
    const codeEl = $('#current-currency');
    const symEl = $('#current-currency-symbol');
    if (codeEl) codeEl.textContent = currentCurrency;
    if (symEl) symEl.textContent = currencySymbols[currentCurrency] || '€';
    const dd = $('#currency-dropdown');
    if (dd) $$('.currency-option', dd).forEach(o => o.classList.toggle('active', o.getAttribute('data-currency') === currentCurrency));
  }

  // ---------- Language & Currency ----------
  function setupLanguageSelector() {
    const wrap = $('#language-selector');
    const toggle = $('#language-toggle');
    const dropdown = $('#language-dropdown');
    if (!wrap || !toggle || !dropdown) return;
    toggle.addEventListener('click', (e) => { e.stopPropagation(); wrap.classList.toggle('open'); });
    dropdown.addEventListener('click', (e) => {
      const opt = e.target.closest('.language-option');
      if (!opt) return;
      const lang = opt.getAttribute('data-lang');
if (!translations[lang]) return;
      currentLanguage = lang; localStorage.setItem('lang', lang);
      applyTranslations();
      wrap.classList.remove('open'); // <-- Cierra al seleccionar
    });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) wrap.classList.remove('open'); });
  }

  function setupCurrencySelector() {
    const wrap = $('#currency-selector');
    const toggle = $('#currency-toggle');
    const dropdown = $('#currency-dropdown');
    if (!wrap || !toggle || !dropdown) return;
    toggle.addEventListener('click', (e) => { e.stopPropagation(); wrap.classList.toggle('open'); });
    dropdown.addEventListener('click', (e) => {
      const opt = e.target.closest('.currency-option');
      if (!opt) return;
      const cur = opt.getAttribute('data-currency');
      if (!currencyRates[cur]) return;
      currentCurrency = cur; localStorage.setItem('currency', cur);
      wrap.classList.remove('open');
      refreshPrices();
      try { document.dispatchEvent(new CustomEvent('currency-changed', { detail: { currency: cur } })); } catch(_){}
    });
    document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) wrap.classList.remove('open'); });
  }

  // ---------- Products list ----------
  function cardHTML(p) {
    return `
    <a class="product-card" href="product.html?id=${p.id}" data-category="${p.category}" data-price="${p.price}" data-product="${p.id}">
      <div class="halloween-badge">💀 Limited Halloween Edition</div>
      <div class="product-image">
        <img src="${p.images.main}" alt="${p.name}" class="product-img" loading="lazy" decoding="async" fetchpriority="low" />
      </div>
      <div class="product-info">
        <h3 class="product-name">${p.name}</h3>
        <div class="product-price">${fmt(p.price)}</div>
        <div class="product-sizes">${p.sizes.map(s => `<span class=\"size-tag\">${s}</span>`).join('')}</div>
      </div>
    </a>`;
  }

  function renderGrid(containerId, list) {
    const grid = document.getElementById(containerId);
    if (!grid) return;
    grid.innerHTML = list.map(cardHTML).join("");
  }

  // ---------- Product page ----------
  function renderProductPage() {
    const params = new URLSearchParams(window.location.search);
    const id = params.get('id');
    const p = products.find(x => x.id === id);
    if (!p) return;
    currentProduct = p; selectedSize = null;
    const lang = currentLanguage;
    $('#product-title') && ($('#product-title').textContent = p.name);
    $('#product-price') && ($('#product-price').textContent = fmt(p.price));
    $('#product-description') && ($('#product-description').textContent = (p.desc[lang] || p.desc.es));
    $('#product-material') && ($('#product-material').textContent = (p.material[lang] || p.material.es));
    $('#product-fit') && ($('#product-fit').textContent = (p.fit[lang] || p.fit.es));
    $('#product-origin') && ($('#product-origin').textContent = (p.origin[lang] || p.origin.es));
    $('#stock-count') && ($('#stock-count').textContent = p.stock);

    const mainImage = $('#product-main-image');
    const thumbs = $$('.thumbnail');
    
    // Recopila todas las URLs de imagen disponibles
    const allImages = [p.images.main, p.images.back, p.images.detail].filter(Boolean);

    if (mainImage) { mainImage.src = p.images.main; mainImage.alt = p.name; mainImage.setAttribute('decoding','async'); mainImage.setAttribute('loading','eager'); mainImage.setAttribute('fetchpriority','high'); }
    
    // Configura las miniaturas
    thumbs.forEach((thumb, i) => {
      const src = allImages[i];
      if (!src) { 
        thumb.style.display = 'none'; // Oculta las miniaturas no usadas
        return; 
      }
      thumb.src = src; thumb.alt = p.name;
      
      // Al hacer click en miniatura: cambia imagen principal
      thumb.addEventListener('click', () => {
        thumbs.forEach(t => t.classList.remove('active'));
        thumb.classList.add('active');
        if (mainImage) mainImage.src = src;
      });
    });
    
    // Al hacer click en imagen principal: abre la galería/zoom
    if (mainImage) { 
        mainImage.addEventListener('click', () => {
            // Encuentra el índice de la imagen principal actual
            const currentSrc = mainImage.src.split('/').pop().split('?')[0]; 
            const allFileNames = allImages.map(url => url.split('/').pop().split('?')[0]);
            let currentIndex = allFileNames.indexOf(currentSrc);
            if(currentIndex === -1) {
                // Intento más robusto para encontrar el índice
                currentIndex = allImages.findIndex(url => mainImage.src.endsWith(url));
            }

            openLightbox(allImages, currentIndex !== -1 ? currentIndex : 0);
        });
    }

    const sizeButtons = $('#size-buttons');
    if (sizeButtons) {
      sizeButtons.innerHTML = p.sizes.map(s => `<button class="size-btn" data-size="${s}">${s}</button>`).join('');
      sizeButtons.addEventListener('click', (e) => {
        const btn = e.target.closest('.size-btn');
        if (!btn) return;
        $$('.size-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedSize = btn.getAttribute('data-size');
      });
    }
    const addBtn = $('#add-to-cart');
    if (addBtn) addBtn.onclick = () => {
      if (!selectedSize) return notify(tr('size_required'), 'error');
      addToCart(p, selectedSize);
      notify(`💀 ${p.name} ${tr('added_to_cart')}`);
    };
  }

  // ---------- Cart ----------
  function saveCart() { try { localStorage.setItem('cart', JSON.stringify(cart)); } catch(_){} }
  function loadCart() { try { const raw = localStorage.getItem('cart'); if (raw) { const parsed = JSON.parse(raw); if (Array.isArray(parsed)) cart = parsed; } } catch(_){} }
  function updateCartDisplay() {
    const count = cart.reduce((s, it) => s + it.quantity, 0);
    const el = $('#cart-count');
    if (el) { el.textContent = String(count); el.classList.toggle('visible', count > 0); }
  }
  function addToCart(p, size) {
    const ex = cart.find(it => it.id === p.id && it.size === size);
    if (ex) ex.quantity += 1; else cart.push({ id: p.id, name: p.name, price: p.price, size, quantity: 1, image: p.images.main });
    saveCart();
    updateCartDisplay();
    if ($('#cart-overlay')?.classList.contains('visible')) renderCartPanel();
  }
  function renderCartPanel() {
    const itemsEl = $('#cart-items'); const subtotalEl = $('#cart-subtotal');
    if (!itemsEl || !subtotalEl) return;
    if (cart.length === 0) { itemsEl.innerHTML = `<div class="empty-cart">${tr('cart_empty')}</div>`; subtotalEl.textContent = fmt(0); return; }
    itemsEl.innerHTML = cart.map(it => `
      <div class="cart-item">
        <div class="cart-item-image"><img src="${it.image}" alt="${it.name}" class="cart-item-thumb" /></div>
        <div class="cart-item-details">
          <div class="cart-item-name">${it.name}</div>
          <div class="cart-item-size">${tr('size_label') || 'Size:'} ${it.size}</div>
          <div class="cart-item-price">${fmt(it.price)}</div>
        </div>
        <div class="cart-item-actions">
          <div class="quantity-controls">
            <button class="quantity-btn" data-act="dec" data-id="${it.id}" data-size="${it.size}">-</button>
            <span class="quantity-value">${it.quantity}</span>
            <button class="quantity-btn" data-act="inc" data-id="${it.id}" data-size="${it.size}">+</button>
          </div>
          <button class="remove-item" data-act="rem" data-id="${it.id}" data-size="${it.size}">💀</button>
        </div>
      </div>`).join('');
    const subtotal = cart.reduce((s, it) => s + it.price * it.quantity, 0);
    subtotalEl.textContent = fmt(subtotal);
    itemsEl.addEventListener('click', onCartActions, { once: true });
  }
  function onCartActions(e) {
    const btn = e.target.closest('[data-act]');
    if (!btn) return;
    const id = btn.getAttribute('data-id'); const size = btn.getAttribute('data-size');
    const it = cart.find(x => x.id === id && x.size === size); if (!it) return;
    const act = btn.getAttribute('data-act');
    if (act === 'inc') it.quantity += 1;
    if (act === 'dec') it.quantity -= 1;
    if (act === 'rem' || it.quantity <= 0) cart = cart.filter(x => !(x.id === id && x.size === size));
    saveCart();
    updateCartDisplay(); renderCartPanel();
  }
  function openCart() { const o = $('#cart-overlay'); if (o) { o.classList.add('visible'); renderCartPanel(); } }
  function closeCart() { const o = $('#cart-overlay'); if (o) o.classList.remove('visible'); }

  // ---------- Image Lightbox/Gallery with Zoom (NUEVO) ----------
  function updateLightboxImage() {
    const lb = document.getElementById('image-lightbox');
    if (!lb) return;
    const img = lb.querySelector('.lightbox-img');
    const prevBtn = lb.querySelector('#lightbox-prev');
    const nextBtn = lb.querySelector('#lightbox-next');
    const counter = lb.querySelector('.lightbox-counter');

    if (!img) return; 

    img.src = currentLightboxImages[currentLightboxIndex];
    img.style.transform = 'translate(0px, 0px) scale(1)';

    if (prevBtn) prevBtn.style.display = currentLightboxImages.length > 1 && currentLightboxIndex > 0 ? 'block' : 'none';
    if (nextBtn) nextBtn.style.display = currentLightboxImages.length > 1 && currentLightboxIndex < currentLightboxImages.length - 1 ? 'block' : 'none';
    if (counter) counter.textContent = `${currentLightboxIndex + 1}/${currentLightboxImages.length}`;
  }

  function openLightbox(images, startIndex) {
    currentLightboxImages = images.filter(Boolean);
    currentLightboxIndex = startIndex;

    if (currentLightboxImages.length === 0) return;

    let lb = document.getElementById('image-lightbox');
    if (!lb) {
      lb = document.createElement('div');
      lb.id = 'image-lightbox';
      lb.className = 'lightbox';
      document.body.appendChild(lb);
    }

    // Ensure enhanced structure exists (topbar + prev/next + content)
    if (!lb.querySelector('.lightbox-content-wrapper')) {
      lb.innerHTML = `
        <div class="lightbox-topbar">
          <span class="lightbox-counter">1/1</span>
          <button id="lightbox-close" class="lightbox-close" aria-label="Close">✕</button>
        </div>
        <div class="lightbox-content-wrapper">
          <button id="lightbox-prev" class="lightbox-nav prev" aria-label="Previous">❮</button>
          <div class="lightbox-content">
            <img class="lightbox-img" alt="" decoding="async" />
          </div>
          <button id="lightbox-next" class="lightbox-nav next" aria-label="Next">❯</button>
        </div>
      `;
    }

    // Wire controls
    const prevBtn = lb.querySelector('#lightbox-prev');
    const nextBtn = lb.querySelector('#lightbox-next');
    const closeBtn = lb.querySelector('#lightbox-close');
    const img = lb.querySelector('.lightbox-img');
    const content = lb.querySelector('.lightbox-content');
    if (!content || !img) return;

    if (prevBtn) prevBtn.onclick = () => {
      if (currentLightboxIndex > 0) { currentLightboxIndex--; updateLightboxImage(); }
    };
    if (nextBtn) nextBtn.onclick = () => {
      if (currentLightboxIndex < currentLightboxImages.length - 1) { currentLightboxIndex++; updateLightboxImage(); }
    };
    if (closeBtn) closeBtn.onclick = () => { lb.classList.remove('open'); document.onkeydown = null; document.onmouseup = null; };

    updateLightboxImage();
    lb.classList.add('open');

    let scale = 1, imgX = 0, imgY = 0, dragging = false, sx = 0, sy = 0;

    const mouseMoveHandler = (e) => { 
      if (!dragging || scale === 1) return;
      imgX += (e.clientX - sx); imgY += (e.clientY - sy);
      sx = e.clientX; sy = e.clientY; apply(); 
    };

    function apply() { img.style.transform = `translate(${imgX}px, ${imgY}px) scale(${scale})`; }

    content.onwheel = null; content.onmousedown = null; content.onmouseup = null; content.onmouseleave = null;
    document.removeEventListener('mousemove', mouseMoveHandler);

    content.onwheel = (e) => { e.preventDefault(); const d = Math.sign(e.deltaY); scale = Math.max(1, Math.min(4, scale - d * 0.1)); if (scale === 1) { imgX = 0; imgY = 0; } apply(); };
    content.onmousedown = (e) => { if (e.target.closest('.lightbox-nav')) return; dragging = true; sx = e.clientX; sy = e.clientY; content.classList.add('grabbing'); document.addEventListener('mousemove', mouseMoveHandler); };

    const stopDragging = () => { if (dragging) { dragging = false; content.classList.remove('grabbing'); document.removeEventListener('mousemove', mouseMoveHandler); } };
    document.onmouseup = stopDragging; content.onmouseleave = () => { if (scale > 1) stopDragging(); };

    lb.onclick = (e) => { if (e.target === lb) { lb.classList.remove('open'); document.onkeydown = null; document.onmouseup = null; } };

    document.onkeydown = (e) => { 
      if (e.key === 'Escape') { lb.classList.remove('open'); document.onkeydown = null; document.onmouseup = null; }
      else if (currentLightboxImages.length > 1) {
        if (e.key === 'ArrowLeft' && currentLightboxIndex > 0) { currentLightboxIndex--; updateLightboxImage(); }
        else if (e.key === 'ArrowRight' && currentLightboxIndex < currentLightboxImages.length - 1) { currentLightboxIndex++; updateLightboxImage(); }
      }
    };
  }

  // ---------- Misc ----------
  function startCountdown() {
    const end = new Date('2025-10-31T23:59:59');
    const banner = $('#countdown'); const dEl = $('#hero-days'); const hEl = $('#hero-hours'); const mEl = $('#hero-minutes'); const sEl = $('#hero-seconds');
    function tick() {
      const now = new Date(); let ms = Math.max(0, end - now);
      const d = Math.floor(ms / 86400000); ms %= 86400000;
      const h = Math.floor(ms / 3600000); ms %= 3600000;
      const m = Math.floor(ms / 60000); ms %= 60000;
      const s = Math.floor(ms / 1000);
      if (banner) banner.textContent = `${d}${tr('days').charAt(0)} ${h}${tr('hours').charAt(0)} ${m}${tr('minutes').charAt(0)} ${s}${tr('seconds').charAt(0)}`;
      if (dEl) dEl.textContent = String(d).padStart(2, '0');
      if (hEl) hEl.textContent = String(h).padStart(2, '0');
      if (mEl) mEl.textContent = String(m).padStart(2, '0');
      if (sEl) sEl.textContent = String(s).padStart(2, '0');
    }
    tick(); setInterval(tick, 1000);
  }
  function notify(msg, type = 'success') {
    const el = document.createElement('div'); el.className = 'notification visible';
    el.innerHTML = `<div class="notification-content"><span class="notification-icon">${type==='error'?'⚠️':'✓'}</span><div><p>${msg}</p></div></div>`;
    document.body.appendChild(el); setTimeout(() => { el.classList.remove('visible'); setTimeout(() => el.remove(), 300); }, 2000);
  }

  // ---------- UX: Fixed header layout (always visible), banner-aware ----------
  function setupHeaderLayout() {
    const header = document.querySelector('.header');
    const banner = document.querySelector('.halloween-banner');
    const root = document.documentElement;
    const body = document.body;
    if (!header) return;

    function apply() {
      const h = header.offsetHeight || 80;
      root.style.setProperty('--header-height', h + 'px');
      if (banner) {
        const bh = banner.offsetHeight || 40;
        root.style.setProperty('--banner-height', bh + 'px');
        root.style.setProperty('--header-offset', '0px');
        body.classList.add('has-banner');
        // Banner stays in normal flow; no fixed positioning
        banner.style.position = '';
        banner.style.top = '';
        banner.style.left = '';
        banner.style.right = '';
        banner.style.zIndex = '';
      } else {
        root.style.setProperty('--header-offset', '0px');
        body.classList.remove('has-banner');
      }
    }

    apply();
    window.addEventListener('resize', apply, { passive: true });
  }

  // ---------- UX: Smooth page transitions ----------
  function runEnterTransition() {
    const root = document.body;
    root.classList.add('page-enter');
    requestAnimationFrame(() => { root.classList.add('page-enter-active'); });
    setTimeout(() => { root.classList.remove('page-enter'); root.classList.remove('page-enter-active'); }, 500);
  }

  // ---------- Checkout ----------
  function initCheckout() {
    loadCart();
    const itemsEl = document.getElementById('checkout-items');
    const subtotalEl = document.getElementById('checkout-subtotal');
    const shippingEl = document.getElementById('checkout-shipping');
    const discountEl = document.getElementById('checkout-discount');
    const totalEl = document.getElementById('checkout-total');
    const methodSel = document.getElementById('shipping-method');
    const countrySel = document.getElementById('country-select');
    const regionSel = document.getElementById('region-select');
    const regionInput = document.getElementById('region-input');
    const regionLabel = document.getElementById('region-label');
    const regionWrapper = document.getElementById('region-wrapper');
    const addressInput = document.querySelector('#checkout-form input[placeholder="Dirección"], #checkout-form input[name="address"]') || document.querySelector('input[placeholder="Dirección"]');
    const couponIn = document.getElementById('coupon-input');
    const applyBtn = document.getElementById('apply-coupon');
    const placeBtn = document.getElementById('place-order');
    // Phone elements
    const phonePrefix = document.getElementById('phone-prefix');
    const phoneNumber = document.getElementById('phone-number');
    // Contact preference
    const contactPref = document.getElementById('contact-preference');

    const COUPONS = { unseen: 0.03 };
    let applied = null;

    // Countries (ISO 3166-1 alpha-2) rendered with Intl.DisplayNames
    const ISO_COUNTRY_CODES = ["AF","AX","AL","DZ","AS","AD","AO","AI","AQ","AG","AR","AM","AW","AU","AT","AZ","BS","BH","BD","BB","BY","BE","BZ","BJ","BM","BT","BO","BQ","BA","BW","BV","BR","IO","BN","BG","BF","BI","CV","KH","CM","CA","KY","CF","TD","CL","CN","CX","CC","CO","KM","CD","CG","CK","CR","CI","HR","CU","CW","CY","CZ","DK","DJ","DM","DO","EC","EG","SV","GQ","ER","EE","SZ","ET","FK","FO","FJ","FI","FR","GF","PF","TF","GA","GM","GE","DE","GH","GI","GR","GL","GD","GP","GU","GT","GG","GN","GW","GY","HT","HM","VA","HN","HK","HU","IS","IN","ID","IR","IQ","IE","IM","IL","IT","JM","JP","JE","JO","KZ","KE","KI","KP","KR","KW","KG","LA","LV","LB","LS","LR","LY","LI","LT","LU","MO","MK","MG","MW","MY","MV","ML","MT","MH","MQ","MR","MU","YT","MX","FM","MD","MC","MN","ME","MS","MA","MZ","MM","NA","NR","NP","NL","NC","NZ","NI","NE","NG","NU","NF","MP","NO","OM","PK","PW","PS","PA","PG","PY","PE","PH","PN","PL","PT","PR","QA","RE","RO","RU","RW","BL","SH","KN","LC","MF","PM","VC","WS","SM","ST","SA","SN","RS","SC","SL","SG","SX","SK","SI","SB","SO","ZA","GS","SS","ES","LK","SD","SR","SJ","SE","CH","SY","TW","TJ","TZ","TH","TL","TG","TK","TO","TT","TN","TR","TM","TC","TV","UG","UA","AE","GB","US","UM","UY","UZ","VU","VE","VN","VG","VI","WF","EH","YE","ZM","ZW"];
    try {
      const dn = new Intl.DisplayNames([currentLanguage || 'es'], { type: 'region' });
      if (countrySel && countrySel.options.length === 0) {
        const frag = document.createDocumentFragment();
        ISO_COUNTRY_CODES.forEach(code => {
          const name = dn.of(code) || code;
          const opt = document.createElement('option'); opt.value = code; opt.textContent = name; frag.appendChild(opt);
        });
        countrySel.appendChild(frag);
        countrySel.value = 'ES';
      }
    } catch (_) {}

    const US_STATES = [
      'Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming'
    ];
    const ES_AUTONOMIES = [
      'Andalucía','Aragón','Principado de Asturias','Illes Balears','Canarias','Cantabria','Castilla y León','Castilla-La Mancha','Cataluña','Extremadura','Galicia','Comunidad de Madrid','Región de Murcia','Comunidad Foral de Navarra','País Vasco','La Rioja','Comunidad Valenciana'
    ];

    function shippingBaseEUR() {
      // Estándar (5-7 días). España (Península/Canarias): 3€; resto: 5€
      const c = (countrySel?.value || '').toUpperCase();
      if (c === 'ES') return 3;
      return 5;
    }

    function subtotal() { return cart.reduce((s, it) => s + it.price * it.quantity, 0); }

    function renderItems() {
      if (!itemsEl) return;
      itemsEl.innerHTML = cart.map(it => `
        <a class="checkout-item" href="product.html?id=${it.id}">
          <div class="ci-thumb"><img src="${it.image}" alt="${it.name}"/></div>
          <div class="ci-info">
            <div class="ci-name">${it.name}</div>
            <div class="ci-meta">${tr('size_label') || 'Talla:'} ${it.size} • x${it.quantity}</div>
          </div>
          <div class="ci-price">${fmt(it.price * it.quantity)}</div>
        </a>
      `).join('');
    }

    function updateTotals() {
      const sub = subtotal();
      const rate = currencyRates[currentCurrency] || 1;
      const thresholdCur = 100 * rate; // free shipping threshold for standard
      let shipEUR = shippingBaseEUR();
      let shipCur = shipEUR * rate;
      if ((methodSel?.value || 'standard') === 'standard' && sub * rate >= thresholdCur) shipCur = 0;
      const disc = applied ? sub * (COUPONS[applied] || 0) : 0;
      const total = (sub - disc) * rate + shipCur;
      if (subtotalEl) subtotalEl.textContent = fmt(sub);
      if (discountEl) discountEl.textContent = applied ? `- ${fmt(disc)}` : fmt(0);
      if (shippingEl) shippingEl.textContent = fmt(shippingBaseEUR());
      if (totalEl) totalEl.textContent = `${currencySymbols[currentCurrency]}${total.toFixed(2)}`;
    }

    renderItems(); updateTotals();

    methodSel && methodSel.addEventListener('change', updateTotals);
    function configureRegionUI() {
      if (!regionWrapper) return;
      const cc = (countrySel?.value || '').toUpperCase();
      regionWrapper.classList.remove('hidden');
      if (cc === 'US') {
        regionLabel.textContent = 'Estado';
        regionInput.classList.add('hidden');
        regionSel.classList.remove('hidden');
        regionSel.innerHTML = US_STATES.map(s => `<option value="${s}">${s}</option>`).join('');
      } else if (cc === 'ES') {
        regionLabel.textContent = 'Comunidad Autónoma';
        regionInput.classList.add('hidden');
        regionSel.classList.remove('hidden');
        regionSel.innerHTML = ES_AUTONOMIES.map(s => `<option value="${s}">${s}</option>`).join('');
      } else {
        regionLabel.textContent = 'Provincia/Estado';
        regionSel.classList.add('hidden');
        regionInput.classList.remove('hidden');
      }
    }

    countrySel && countrySel.addEventListener('change', () => { configureRegionUI(); updateTotals(); });
    regionSel && regionSel.addEventListener('change', updateTotals);
    regionInput && regionInput.addEventListener('input', () => {});
    configureRegionUI();

    // Phone input: formatting + validation by prefix
    (function setupPhoneInput(){
      if (!phonePrefix || !phoneNumber) return;

      const phoneRules = {
        '+34': { groups: [3,3,3], digits: 9, placeholder: '612 345 678' },
        '+1':  { groups: [3,3,4], digits: 10, placeholder: '(555) 123-4567', decorate: true },
        '+44': { groups: [4,3,4], digits: 11, placeholder: '7123 456 7890' },
        '+33': { groups: [1,2,2,2,2], digits: 9, placeholder: '6 12 34 56 78' },
        '+49': { groups: [3,3,4], digits: 10, placeholder: '151 234 5678' },
        '+39': { groups: [3,3,4], digits: 10, placeholder: '312 345 6789' },
        '+351':{ groups: [3,3,3], digits: 9, placeholder: '912 345 678' },
        '+31': { groups: [3,3,3], digits: 9, placeholder: '612 345 678' },
        '+32': { groups: [3,3,3], digits: 9, placeholder: '470 123 456' },
        '+41': { groups: [2,3,2,2], digits: 9, placeholder: '79 123 45 67' },
        '+43': { groups: [3,3,4], digits: 10, placeholder: '664 123 4567' },
        '+45': { groups: [2,2,2,2], digits: 8, placeholder: '12 34 56 78' },
        '+46': { groups: [3,3,3], digits: 9, placeholder: '701 234 567' },
        '+47': { groups: [3,2,3], digits: 8, placeholder: '412 34 567' },
        '+358':{ groups: [3,3,3], digits: 9, placeholder: '401 234 567' },
        '+353':{ groups: [3,3,3], digits: 9, placeholder: '851 234 567' },
        '+48': { groups: [3,3,3], digits: 9, placeholder: '512 345 678' },
        '+420':{ groups: [3,3,3], digits: 9, placeholder: '601 234 567' },
        '+30': { groups: [3,3,4], digits: 10, placeholder: '691 234 5678' },
        '+86': { groups: [3,4,4], digits: 11, placeholder: '138 1234 5678' },
        '+81': { groups: [3,4,4], digits: 11, placeholder: '070 1234 5678' },
        '+82': { groups: [2,3,4], digits: 10, placeholder: '10 123 4567' },
        '+61': { groups: [3,3,3], digits: 9, placeholder: '412 345 678' },
        '+64': { groups: [2,3,4], digits: 9, placeholder: '21 123 4567' },
        '+55': { groups: [2,5,4], digits: 11, placeholder: '11 91234 5678' },
        '+52': { groups: [3,3,4], digits: 10, placeholder: '222 123 4567' },
        '+54': { groups: [3,3,4], digits: 10, placeholder: '911 123 4567' },
        '+56': { groups: [1,4,4], digits: 9, placeholder: '9 1234 5678' },
        '+57': { groups: [3,3,4], digits: 10, placeholder: '321 123 4567' },
        '+51': { groups: [3,3,3], digits: 9, placeholder: '912 345 678' },
        '+27': { groups: [2,3,4], digits: 9, placeholder: '82 123 4567' },
        '+91': { groups: [5,5], digits: 10, placeholder: '98765 43210' },
        '+971':{ groups: [1,3,4], digits: 9, placeholder: '5 123 4567' },
        '+966':{ groups: [3,3,4], digits: 9, placeholder: '512 345 678' },
        '+7':  { groups: [3,3,2,2], digits: 10, placeholder: '912 345 67 89' },
        '+90': { groups: [3,3,4], digits: 10, placeholder: '530 123 4567' }
      };

      function digitsOnly(s){ return (s||'').replace(/\D+/g,''); }
      function applyGroups(digits, groups){
        let out = '', i = 0, gIndex = 0; const total = digits.length;
        while (i < total){
          const size = groups[gIndex] || 3;
          out += digits.slice(i, i + size);
          i += size; gIndex++;
          if (i < total) out += ' ';
        }
        return out.trim();
      }
      function currentRule(){
        const v = phonePrefix.value || '+34';
        return phoneRules[v] || { groups: [3,3,3], digits: 9, placeholder: '612 345 678' };
      }
      function updateUI(){
        const rule = currentRule();
        phoneNumber.placeholder = rule.placeholder;
        phoneNumber.setAttribute('data-max-digits', String(rule.digits));
        phoneNumber.setAttribute('autocomplete','tel');
        phoneNumber.setAttribute('inputmode','tel');
        // Reset formatting
        const raw = digitsOnly(phoneNumber.value).slice(0, rule.digits);
        phoneNumber.value = applyGroups(raw, rule.groups);
        validate();
      }
      function validate(){
        const rule = currentRule();
        const raw = digitsOnly(phoneNumber.value);
        const ok = raw.length === rule.digits;
        phoneNumber.classList.toggle('invalid', !ok && raw.length > 0);
        phoneNumber.setCustomValidity(ok ? '' : 'Número de teléfono inválido para el prefijo seleccionado');
        return ok;
      }
      function onInput(){
        const rule = currentRule();
        let raw = digitsOnly(phoneNumber.value).slice(0, rule.digits);
        phoneNumber.value = applyGroups(raw, rule.groups);
        validate();
      }

      phonePrefix.addEventListener('change', updateUI);
      phoneNumber.addEventListener('input', onInput);
      phoneNumber.addEventListener('blur', validate);
      updateUI();

      // Intercept place order to ensure phone validity
      placeBtn && placeBtn.addEventListener('click', (e) => {
        if (!validate()){
          e.preventDefault();
          phoneNumber.focus();
          notify('Revisa el teléfono: formato inválido para el prefijo elegido', 'error');
        }
      });
    })();

    // Contact preference (persist lightweight)
    (function setupContactPreference(){
      if (!contactPref) return;
      try { const saved = localStorage.getItem('contact_pref'); if (saved) contactPref.value = saved; } catch(_){ }
      contactPref.addEventListener('change', () => { try { localStorage.setItem('contact_pref', contactPref.value); } catch(_){ } });
    })();

    // Visible coupon input
    applyBtn && applyBtn.addEventListener('click', () => {
      const code = (couponIn?.value || '').trim().toLowerCase();
      if (!code) { applied = null; updateTotals(); return; }
      if (!(code in COUPONS)) { notify('Cupón no válido', 'error'); applied = null; updateTotals(); return; }
      applied = code; notify('Cupón aplicado ✓'); updateTotals();
    });

    document.addEventListener('currency-changed', updateTotals);

    // Google Places Autocomplete (opcional si está disponible)
    try {
      if (window.google && window.google.maps && window.google.maps.places && addressInput) {
        const autocomplete = new google.maps.places.Autocomplete(addressInput, { types: ['geocode'] });
        autocomplete.addListener('place_changed', () => { /* opcional: extraer componentes */ });
      }
    } catch(_){}

    placeBtn && placeBtn.addEventListener('click', async (e) => {
      e.preventDefault();
      try {
        // Si teléfono inválido, no continúa (validador ya añadido antes)
        const country = (countrySel?.value || 'ES');
        const shippingMethod = (methodSel?.value || 'standard');
        const prefix = (document.getElementById('phone-prefix')?.value || '+34');
        const phone = (document.getElementById('phone-number')?.value || '');
        const contactPref = (document.getElementById('contact-preference')?.value || 'any');

        const payload = {
          items: cart.map(it => ({ id: it.id, size: it.size, quantity: it.quantity })),
          country,
          shippingMethod,
          phone: { prefix, number: phone },
          contactPreference: contactPref,
          coupon: (document.getElementById('coupon-input')?.value || '').trim()
        };

        const res = await fetch('/api/create-checkout-session', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error('Error creando sesión de pago');
        const { id } = await res.json();
        const pk = document.querySelector('meta[name="stripe-pk"]')?.content || 'pk_test_REPLACE_ME';
        const stripe = window.Stripe(pk);
        const { error } = await stripe.redirectToCheckout({ sessionId: id });
        if (error) throw error;
      } catch (err) {
        notify('No se pudo iniciar el pago', 'error');
        console.error(err);
      }
    });
  }

  function enablePageTransitions() {
    const root = document.body;
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('#') || a.target === '_blank' || a.hasAttribute('download')) return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin) return;
      e.preventDefault();
      root.classList.add('page-leave-left');
      setTimeout(() => { location.href = a.href; }, 380);
    });
  }

  // ---------- Page inits ----------
  function initCommon() {
    setupLanguageSelector();
    setupCurrencySelector();
    loadCart();
    updateCartDisplay();
    const cartIcon = $('#cart-icon'); const cartClose = $('#cart-close'); const overlay = $('#cart-overlay');
    cartIcon && cartIcon.addEventListener('click', openCart);
    overlay && overlay.addEventListener('click', (e) => { if (e.target === overlay) closeCart(); });
    cartClose && cartClose.addEventListener('click', closeCart);
    const checkoutBtn = $('#checkout-btn');
    checkoutBtn && checkoutBtn.addEventListener('click', (e) => { e.preventDefault(); closeCart(); location.href = 'checkout.html'; });
    applyTranslations();
    refreshPrices();
    startCountdown();
    setupHeaderLayout();
    enablePageTransitions();
    runEnterTransition();
    const exploreBtn = $('.explore-collection-btn'); const section = $('#collection-section');
    if (exploreBtn && section) exploreBtn.addEventListener('click', (e) => { e.preventDefault(); section.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  }
  function initHome() { renderGrid('products-grid', products); setupProductCardEffects(); }
  function initCollection() {
    renderGrid('collection-products-grid', products);
    setupProductCardEffects();
    
    // Get all filter elements
    const searchInput = $('#search-input');
    const cat = $('#category-filter');
    const colorFilter = $('#color-filter');
    const size = $('#size-filter');
    const sort = $('#sort-filter');
    const priceMin = $('#price-min');
    const priceMax = $('#price-max');
    const priceDisplay = $('#price-range-display');
    
    // Update price range display
    function updatePriceDisplay() {
      const min = parseInt(priceMin?.value || '0');
      const max = parseInt(priceMax?.value || '100');
      if (priceDisplay) {
        const symbol = currencySymbols[currentCurrency] || '€';
        const minPrice = Math.round(min * currencyRates[currentCurrency]);
        const maxPrice = Math.round(max * currencyRates[currentCurrency]);
        priceDisplay.textContent = `${symbol}${minPrice} - ${symbol}${maxPrice}`;
      }
    }
    
    function apply() {
      let list = [...products];
      
      // Search filter
      const searchTerm = (searchInput?.value || '').toLowerCase().trim();
      if (searchTerm) {
        list = list.filter(p => 
          p.name.toLowerCase().includes(searchTerm) ||
          (p.desc[currentLanguage] || '').toLowerCase().includes(searchTerm) ||
          p.category.toLowerCase().includes(searchTerm)
        );
      }
      
      // Category filter
      const c = cat?.value || 'all';
      if (c !== 'all') list = list.filter(p => p.category === c);
      
      // Color filter
      const color = colorFilter?.value || 'all';
      if (color !== 'all') list = list.filter(p => p.color === color);
      
      // Size filter (visual only - all products have all sizes)
      const sizeVal = size?.value || 'all';
      if (sizeVal !== 'all') list = list.filter(p => p.sizes.includes(sizeVal));
      
      // Price range filter
      const minPrice = parseInt(priceMin?.value || '0');
      const maxPrice = parseInt(priceMax?.value || '100');
      list = list.filter(p => p.price >= minPrice && p.price <= maxPrice);
      
      // Sort
      const s = sort?.value || 'default';
      if (s === 'price-asc') {
        list.sort((a,b) => a.price - b.price);
      } else if (s === 'price-desc') {
        list.sort((a,b) => b.price - a.price);
      } else if (s === 'featured') {
        list.sort((a,b) => a.ranking - b.ranking);
      }
      
      renderGrid('collection-products-grid', list);
      refreshPrices();
      setupProductCardEffects();
    }
    
    // Add event listeners
    searchInput && searchInput.addEventListener('input', apply);
    cat && cat.addEventListener('change', apply);
    colorFilter && colorFilter.addEventListener('change', apply);
    size && size.addEventListener('change', apply);
    sort && sort.addEventListener('change', apply);
    priceMin && priceMin.addEventListener('input', () => { updatePriceDisplay(); apply(); });
    priceMax && priceMax.addEventListener('input', () => { updatePriceDisplay(); apply(); });
    
    // Listen to currency changes
    document.addEventListener('currency-changed', () => { updatePriceDisplay(); apply(); });
    
    // Initial display
    updatePriceDisplay();
    apply();
  }
  function initProduct() { renderProductPage(); }

  // ---------- UX: Product card ripple and hover helpers ----------
  function setupProductCardEffects() {
    const grids = ['products-grid', 'collection-products-grid'];
    grids.forEach(id => {
      const grid = document.getElementById(id);
      if (!grid) return;
      grid.addEventListener('click', (e) => {
        const card = e.target.closest('.product-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const ripple = document.createElement('span');
        ripple.className = 'ripple';
        const x = e.clientX - rect.left; const y = e.clientY - rect.top;
        ripple.style.left = x + 'px'; ripple.style.top = y + 'px';
        card.appendChild(ripple);
        setTimeout(() => ripple.remove(), 520);
      });
    });
  }

  function initFAQ() {
    const container = $('#faq-container');
    if (!container) return;

    const faqs = [
      {q: tr('faq_q1'), a: tr('faq_a1')},
      {q: tr('faq_q2'), a: tr('faq_a2')},
      {q: tr('faq_q3'), a: tr('faq_a3')},
      {q: tr('faq_q4'), a: tr('faq_a4')},
      {q: tr('faq_q5'), a: tr('faq_a5')},
      {q: tr('faq_q6'), a: tr('faq_a6')},
      {q: tr('faq_q7'), a: tr('faq_a7')},
      {q: tr('faq_q8'), a: tr('faq_a8')}
    ];

    container.innerHTML = faqs.map((faq, index) => `
      <div class="faq-item">
        <div class="faq-question" data-faq="${index}">
          <h3>${faq.q}</h3>
          <span class="faq-icon">+</span>
        </div>
        <div class="faq-answer" data-answer="${index}">
          <p>${faq.a}</p>
        </div>
      </div>
    `).join('');

    container.addEventListener('click', (e) => {
      const question = e.target.closest('.faq-question');
      if (!question) return;
      
      const faqIndex = question.getAttribute('data-faq');
      const answer = container.querySelector(`[data-answer="${faqIndex}"]`);
      const icon = question.querySelector('.faq-icon');
      
      if (answer && icon) {
        const isOpen = answer.classList.contains('open');
        
        // Close all other FAQ items
        container.querySelectorAll('.faq-answer.open').forEach(a => a.classList.remove('open'));
        container.querySelectorAll('.faq-icon').forEach(i => i.textContent = '+');
        
        if (!isOpen) {
          answer.classList.add('open');
          icon.textContent = '-';
        }
      }
    });
  }

  // ---------- Size Guide Assistant ----------
  function initSizeGuide() {
    const form = document.getElementById('size-assistant-form');
    if (!form) return;
    const heightEl = document.getElementById('height-input');
    const weightEl = document.getElementById('weight-input');
    const fitEl = document.getElementById('fit-preference');
    const prodEl = document.getElementById('product-type');
    const box = document.getElementById('size-recommendation');
    const out = document.getElementById('recommendation-text');

    function sizeUp(s) { return s === 'S' ? 'M' : s === 'M' ? 'L' : s === 'L' ? 'XL' : 'XL'; }
    function sizeDown(s) { return s === 'XL' ? 'L' : s === 'L' ? 'M' : s === 'M' ? 'S' : 'S'; }

    function baseSize(h, w) {
      if (h <= 170 && w <= 65) return 'S';
      if (h <= 180 && w <= 80) return 'M';
      if (h <= 190 && w <= 95) return 'L';
      return 'XL';
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const h = parseInt(heightEl?.value || '0', 10);
      const w = parseInt(weightEl?.value || '0', 10);
      const fit = (fitEl?.value || 'regular');
      const prod = (prodEl?.value || 'tee');
      if (!h || !w || !fit || !prod) return notify('Completa todos los campos', 'error');

      let sz = baseSize(h, w);
      if (fit === 'tight') sz = sizeDown(sz);
      if (fit === 'loose') sz = sizeUp(sz);
      // Outerwear tends to feel snugger
      if ((prod === 'hoodie' || prod === 'zipper') && fit === 'regular' && (h >= 185 || w >= 85)) sz = sizeUp(sz);

      const msg = `Recomendación: ${sz} (${prod === 'tee' ? 'Camiseta' : prod === 'hoodie' ? 'Sudadera' : 'Zipper'} • ${fit})`;
      if (out) out.textContent = msg;
      if (box) box.classList.remove('hidden');
      box?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });
  }

  function isIndexLoader() { return /index\.html?$/.test((location.pathname||'').toLowerCase()); }

  // ---------- Bootstrap ----------
  function init() {
    if (isIndexLoader()) return; // index: solo pantalla de carga y redirección
    initCommon();
    const path = (location.pathname||'').toLowerCase();
    if (path.endsWith('home.html') || path.endsWith('/')) initHome();
    else if (path.endsWith('collection.html')) initCollection();
    else if (path.endsWith('product.html')) initProduct();
    else if (path.endsWith('faq.html')) initFAQ();
    else if (path.endsWith('size-guide.html')) initSizeGuide();
    else if (path.endsWith('checkout.html')) initCheckout();
    else initHome();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();