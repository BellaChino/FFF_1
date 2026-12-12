# FFF · Function Freedom Fitness — en 2 minutos

**Qué es.** FFF es una app de entrenamiento funcional y nutrición simple. No te pide números sueltos: tú eliges un objetivo dentro de un ciclo (definición, volumen, mantenimiento o reacondicionamiento) y la app te propone metas diarias orientativas de calorías, proteína, minutos activos y agua. Te explica de dónde sale cada número y qué pasa si lo cambias. Solo las aplica cuando tú confirmas.

**Para quién.** Para personas adultas que quieren moverse mejor y comer simple: quien empieza, quien vuelve después de una pausa, quien ya entrena y grupos de amigos que se animan entre sí. Los casos de embarazo, lactancia o trastornos alimentarios se derivan a un profesional y no reciben propuestas automáticas.

**Qué incluye (app v1.6).**
- **Hoy:** actividad, agua, comidas y pasos, con tu aguacatito.
- **Entrenar:** rutinas funcionales en secuencia según tu enfoque (Function, Freedom o Fitness).
- **Recetario y plan semanal:** recetas, lista de compras y virales de redes rehechas para ser más nutritivas.
- **Objetivos:** metas sugeridas por ciclo, con el impacto que ves antes de confirmar.
- **Perfil de salud:** medidas y antecedentes clínicos.
- **Conexiones:** Google, Apple u Outlook Calendar y Apple Salud o Health Connect. La lista de compras se envía a Alexa, Recordatorios, Keep, Todoist o WhatsApp.
- **Grupos de amigos:** ranking semanal, ánimos y regalos.
- **Respaldo científico:** cada cálculo, rango y aviso cita su fuente (OMS, ACSM, ADA, ACOG, KDIGO, NICE).
- **Aguacatito y Huesito:** Aguacatito es tu ávatar, y le desbloqueas ropa con puntos; Huesito es tu guía, y te hace preguntas para conocerte.

**Cómo funciona por dentro.**
- PWA client-first: se instala desde el navegador y funciona sin conexión gracias a un Service Worker.
- Tus datos se quedan en tu dispositivo y puedes exportarlos o importarlos en JSON.
- El dominio está en un core de JavaScript puro que se comparte entre el navegador y Node.
- Los números salen de un motor de reglas versionado que pueden revisar profesionales. La IA solo redacta las explicaciones.
- El servidor es mínimo. Para los grupos solo recibe alias y puntos de la semana, nunca peso, medidas ni comidas. Alexa se conecta con un código de 6 dígitos que vale 10 minutos, y el calendario y las apps de salud solo se conectan si tú lo pides.
- Tiene pruebas unitarias, pruebas end-to-end con Playwright y revisión de accesibilidad con axe.

*Metas con criterio. Hábitos que se sostienen.*
