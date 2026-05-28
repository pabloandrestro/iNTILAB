import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini AI client
let aiInstance: GoogleGenAI | null = null;
function getAI(): GoogleGenAI {
  if (!aiInstance) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error("GEMINI_API_KEY environment variable is required");
    }
    aiInstance = new GoogleGenAI({ apiKey });
  }
  return aiInstance;
}

// Memory Stores for persistence during container session
interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  fullText: string;
  date: string;
  category: string;
  imageUrl: string;
  readTime: string;
  tags?: string[];
  published?: boolean;
}

interface ContactMessage {
  id: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  subject: string;
  message: string;
  date: string;
}

let postsStore: NewsArticle[] = [
  {
    id: "news-usm-valpo",
    title: "INTILAB consolida oficina en el Edificio T de la Universidad Santa María de Valparaíso",
    summary: "Nuestra consolidación en el polo universitario de Valparaíso permitirá acelerar prototipos de Realidad Inmersiva y Sistemas Inteligentes vinculando estudiantes de ingeniería.",
    fullText: "INTILAB ha formalizado la apertura de su espacio de co-creación en el mismísimo e histórico Edificio T, de la emblemática Casa Central de la Universidad Técnica Federico Santa María en Valparaíso (Avda. España #1680). Este hito representa un puente inmediato para incorporar tesistas e ingenieros con extraordinario potencial técnico para cooperar con las empresas filiales WCubo y Virtualizar+. Philippe Sapiains, cofundador de Virtualizar+, recalcó que la cercanía inmediata a los laboratorios facilitará el testing directo de herramientas WebXR aplicadas a la educación local chilena.",
    date: "2026-05-15",
    category: "Institucional",
    imageUrl: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600",
    readTime: "4 min de lectura",
    tags: ["valparaiso", "usm", "realidad-virtual", "alianza"],
    published: true
  },
  {
    id: "news-iot-caudal",
    title: "Lanzamiento piloto de Elqui-IoT: Monitoreo hídrico de precisión en el Valle de Elqui",
    summary: "Una solución real de hardware cooperativo chileno y software robusto para mitigar de manera inteligente el impacto de la catástrofe climática en la agricultura local.",
    fullText: "Tras intensos meses de desarrollo y calibración, las empresas de INTILAB en conjunto con la Asociación de Canalistas del Río Elqui han encendido los primeros 12 nodos de telemetría IoT. El software del servidor, construido por el equipo liderado por Iván Leal de WCubo, está procesando eficientemente miles de métricas de flujo volumétrico hídrico por hora. La Dra. Constanza Rojas de EcoSerena precisó que ‘estamos devolviendo la tranquilidad a pequeños parceleros mediante la democratización de la información. Saber con exactitud cuánta agua corre, reduce el estrés de gestión y elimina las sospechas de pérdidas innecesarias.’",
    date: "2026-04-22",
    category: "Tecnología",
    imageUrl: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600",
    readTime: "5 min de lectura",
    tags: ["elqui", "iot", "sustentabilidad", "agua"],
    published: true
  },
  {
    id: "news-render-vr-tourist",
    title: "La visualización 3D cobra fuerza en el turismo y desarrollo educacional regional",
    summary: "Se prevé una masificación en el uso de gemelos arquitectónicos digitales para museos y centros patrimoniales costeados por fondos estatales e iniciativas privadas.",
    fullText: "Philippe Sapiains compartió perspectivas cruciales sobre la creciente demanda de renders arquitectónicos e interfaces inmersivas 3D de alta gama tras el confinamiento y la virtualización global. Hoy en día, los museos regionales chilenos, las corporaciones municipales turísticas e inmobiliarias del norte están buscando soluciones interactivas que trasciendan la tradicional foto 2D. Con un incremento del fomento del turismo en la Región de Coquimbo, las maquetas de realidad virtual diseñadas por Virtualizar+ integradas con las API de alta disponibilidad programadas por WCubo, se perfilan como el principal estándar tecnológico del sector.",
    date: "2026-03-10",
    category: "Ecosistema",
    imageUrl: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=600",
    readTime: "3 min de lectura",
    tags: ["virtualizar", "3d", "turismo", "educacion"],
    published: true
  }
];

let contactMessagesStore: ContactMessage[] = [];

// API Endpoints

// 1. Contact Form Submission with validation
app.post("/api/contact", (req: express.Request, res: express.Response) => {
  try {
    const { name, email, phone, company, subject, message } = req.body;
    const errors: Record<string, string> = {};

    // Server-Side Validations
    if (!name || name.trim().length < 2) {
      errors.name = "El nombre es obligatorio y debe tener al menos 2 caracteres.";
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email.trim())) {
      errors.email = "Debe proporcionar una dirección de correo electrónico válida (ej: nombre@correo.com).";
    }

    if (!subject || subject.trim().length === 0) {
      errors.subject = "El asunto es obligatorio.";
    }

    if (!message || message.trim().length < 10) {
      errors.message = "El mensaje es obligatorio y debe tener al menos 10 caracteres.";
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({ success: false, errors });
      return;
    }

    // Save message locally
    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: name.trim(),
      email: email.trim(),
      phone: phone ? phone.trim() : undefined,
      company: company ? company.trim() : undefined,
      subject: subject.trim(),
      message: message.trim(),
      date: new Date().toLocaleDateString("es-CL", {
        year: "numeric",
        month: "long",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };

    contactMessagesStore.push(newMessage);
    console.log(`[Contact Form] Nuevo mensaje recibido de ${newMessage.name}`);

    res.json({ success: true, message: "Mensaje recibido correctamente.", messageData: newMessage });
  } catch (error: any) {
    console.error("Error en /api/contact:", error);
    res.status(500).json({ error: "Ocurrió un error al procesar el formulario en el servidor." });
  }
});

// 2. Fetch Blog Posts (all for admins, or published only for public visitors)
app.get("/api/posts", (req: express.Request, res: express.Response) => {
  const includeDrafts = req.query.admin === "true";
  if (includeDrafts) {
    res.json(postsStore);
  } else {
    res.json(postsStore.filter(post => post.published !== false));
  }
});

// 3. Create a Blog Post
app.post("/api/posts", (req: express.Request, res: express.Response) => {
  try {
    const { title, summary, fullText, category, imageUrl, tags, published, readTime } = req.body;
    const errors: Record<string, string> = {};

    if (!title || title.trim().length < 5) {
      errors.title = "El título debe tener al menos 5 caracteres.";
    }
    if (!summary || summary.trim().length < 10) {
      errors.summary = "El resumen debe tener al menos 10 caracteres.";
    }
    if (!fullText || fullText.trim().length < 20) {
      errors.fullText = "El contenido principal debe tener al menos 20 caracteres.";
    }
    if (!category || category.trim().length === 0) {
      errors.category = "La categoría es obligatoria.";
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({ success: false, errors });
      return;
    }

    const defaultImages = [
      "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=600",
      "https://images.unsplash.com/photo-1473968512647-3e447244af8f?auto=format&fit=crop&q=80&w=600"
    ];

    const currentImg = imageUrl && imageUrl.trim().length > 0 ? imageUrl.trim() : defaultImages[Math.floor(Math.random() * defaultImages.length)];
    const words = fullText.trim().split(/\s+/).length;
    const computedReadTime = readTime || `${Math.max(1, Math.ceil(words / 200))} min de lectura`;

    const newPost: NewsArticle = {
      id: `post-${Date.now()}`,
      title: title.trim(),
      summary: summary.trim(),
      fullText: fullText.trim(),
      date: new Date().toISOString().split("T")[0],
      category: category.trim(),
      imageUrl: currentImg,
      readTime: computedReadTime,
      tags: Array.isArray(tags) ? tags.map(t => t.trim().toLowerCase()).filter(t => t.length > 0) : [],
      published: published !== false
    };

    postsStore.unshift(newPost);
    res.json({ success: true, post: newPost });
  } catch (error: any) {
    console.error("Error al crear artículo:", error);
    res.status(500).json({ error: "Ocurrió un error al crear la publicación." });
  }
});

// 4. Update an existing Blog Post
app.put("/api/posts/:id", (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    const { title, summary, fullText, category, imageUrl, tags, published, readTime } = req.body;
    const errors: Record<string, string> = {};

    const postIndex = postsStore.findIndex(p => p.id === id);
    if (postIndex === -1) {
      res.status(404).json({ success: false, error: "Publicación no encontrada." });
      return;
    }

    if (title && title.trim().length < 5) {
      errors.title = "El título debe tener al menos 5 caracteres.";
    }
    if (summary && summary.trim().length < 10) {
      errors.summary = "El resumen debe tener al menos 10 caracteres.";
    }
    if (fullText && fullText.trim().length < 20) {
      errors.fullText = "El contenido principal debe tener al menos 20 caracteres.";
    }
    if (category && category.trim().length === 0) {
      errors.category = "La categoría es obligatoria.";
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({ success: false, errors });
      return;
    }

    const currentPost = postsStore[postIndex];
    const words = fullText ? fullText.trim().split(/\s+/).length : 0;
    const computedReadTime = readTime || (fullText ? `${Math.max(1, Math.ceil(words / 200))} min de lectura` : currentPost.readTime);

    const updatedPost: NewsArticle = {
      ...currentPost,
      title: title ? title.trim() : currentPost.title,
      summary: summary ? summary.trim() : currentPost.summary,
      fullText: fullText ? fullText.trim() : currentPost.fullText,
      category: category ? category.trim() : currentPost.category,
      imageUrl: imageUrl !== undefined ? imageUrl.trim() : currentPost.imageUrl,
      readTime: computedReadTime,
      tags: Array.isArray(tags) ? tags.map(t => t.trim().toLowerCase()).filter(t => t.length > 0) : currentPost.tags,
      published: published !== undefined ? published : currentPost.published
    };

    postsStore[postIndex] = updatedPost;
    res.json({ success: true, post: updatedPost });
  } catch (error: any) {
    console.error("Error al actualizar artículo:", error);
    res.status(500).json({ error: "Ocurrió un error al actualizar la publicación." });
  }
});

// 5. Delete a Blog Post
app.delete("/api/posts/:id", (req: express.Request, res: express.Response) => {
  try {
    const { id } = req.params;
    const postIndex = postsStore.findIndex(p => p.id === id);
    if (postIndex === -1) {
      res.status(404).json({ success: false, error: "Publicación no encontrada." });
      return;
    }

    postsStore.splice(postIndex, 1);
    res.json({ success: true, message: "Publicación eliminada correctamente." });
  } catch (error: any) {
    console.error("Error al eliminar artículo:", error);
    res.status(500).json({ error: "Ocurrió un error al eliminar la publicación." });
  }
});

// AI Evaluator for Innovation Projects
app.post("/api/evaluate", async (req: express.Request, res: express.Response) => {
  try {
    const { idea, sector, companyContext } = req.body;
    if (!idea) {
      res.status(400).json({ error: "La idea de proyecto es requerida" });
      return;
    }

    const ai = getAI();
    const prompt = `
Eres el Evaluador Inteligente de Proyectos de Innovación de INTILAB (Centro de Innovación en La Serena y Valparaíso, Chile).
Has recibido una propuesta de proyecto de un emprendedor. Tu tarea es analizarla y proponer un plan de acción estratégico de cómo se puede materializar este proyecto utilizando las competencias y sinergias de nuestras empresas asociadas destacadas:

NUESTRAS EMPRESAS ASOCIADAS:
1. **WCubo** (Liderado por Iván Leal - Director de Informática y Sistemas).
   - **Especialidad**: Ingeniería de software robusta, desarrollo de apps web/móviles, integraciones empresariales, bases de datos complejas, automatización e infraestructura IT.
   - **Aporte al proyecto**: Diseñar, desarrollar e implementar el backend, las arquitecturas de datos, la lógica del sistema, y asegurar la escalabilidad digital de la propuesta.

2. **Virtualizar +** (Liderado por Philippe Sapiains - Licenciado en Arquitectura).
   - **Especialidad**: Visualización 3D arquitectónica interactiva, realidad virtual (VR), realidad aumentada (AR), renders de alta resolución, gemelos digitales y metaversos locales aplicados a turismo, educación e inmobiliaria.
   - **Aporte al proyecto**: Crear la interfaz inmersiva, prototipado visual en 3D, simulaciones espaciales, o la experiencia interactiva que permita simular o comercializar la idea.

3. **EcoSerena** (Iniciativa ecológica de INTILAB en la Región de Coquimbo).
   - **Especialidad**: Eficiencia energética, sustentabilidad aplicada, economía circular y tecnologías ecológicas.
   - **Aporte al proyecto**: Asegurar que el proyecto tenga un diseño sostenible, optimizando el uso de recursos y certificando el bajo impacto ambiental.

Analiza el siguiente proyecto:
- **Idea del proyecto**: "${idea}"
- **Sector de Innovación**: ${sector || "General/Tecnología"}
- **Contexto o Sponsor**: ${companyContext || "Público general / Emprendedor individual"}

Por favor, genera un informe estructurado e impecablemente formateado en Markdown con las siguientes secciones en español:
1. **Análisis de Innovación y Viabilidad**: Una evaluación objetiva de la idea, destacando sus fortalezas y el valor que aporta al mercado.
2. **Sinergia Tecnológica con WCubo**: Describe minuciosamente cómo WCubo puede desarrollar e integrar la arquitectura informática, base de datos y desarrollo backend/frontend.
3. **Sinergia Visual e Inmersiva con Virtualizar +**: Detalla el papel de Virtualizar + para el modelado 3D, realidad aumentada, renders comerciales o recorridos inmersivos en VR.
4. **Sello de Sustentabilidad con EcoSerena**: Cómo integrar eficiencia de recursos, economía circular o un enfoque verde que eleve el valor social/ecológico del proyecto.
5. **Plan de Ruta Sugerido (Hitos de Innovación)**: Un roadmap de 3-4 hitos estratégicos para prototipar, validar e implementar la solución.

Mantén un tono profesional, motivador, altamente consultivo y riguroso. Al final, invita cálidamente al usuario a agendar una reunión presencial en La Serena (Marcela Paz #561) o Valparaíso (Edificio T, Universidad Santa María, Avda. España #1680) escribiendo a info@intilab.cl.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    const resultText = response.text || "Hubo un problema al procesar la propuesta.";
    res.json({ result: resultText });
  } catch (error: any) {
    console.error("Error en /api/evaluate:", error);
    res.status(500).json({ error: error.message || "Error interno del servidor" });
  }
});

// AI Chatbot for General Inquiries
app.post("/api/chat", async (req: express.Request, res: express.Response) => {
  try {
    const { message, history } = req.body;
    if (!message) {
      res.status(400).json({ error: "El mensaje es requerido" });
      return;
    }

    const ai = getAI();
    
    const systemPrompt = `
Eres "Inti-Asesor", el asistente virtual inteligente de INTILAB (Centro de Innovación con sedes en La Serena y Valparaíso, Chile).
Tu objetivo es guiar a los visitantes, responder sus dudas sobre nuestra agrupación y asesorarles en cómo podemos potenciar sus ideas de innovación.

INFORMACIÓN CLAVE DE INTILAB:
- **¿Qué es INTILAB?** Una agrupación sinérgica de emprendedores y empresas dedicadas al desarrollo de proyectos de innovación de alto impacto en rubros tecnológicos, constructivos, arquitectónicos y ecológicos.
- **Servicios/Sinergias**:
  - **WCubo** (Iván Leal): Ingeniería de sistemas, desarrollo de software, plataformas de gestión y bases de datos.
  - **Virtualizar +** (Philippe Sapiains): Visualización 3D, recorridos virtuales, realidad virtual (VR) y realidad aumentada (AR) para turismo, inmobiliarias y educación.
  - **EcoSerena**: Consultoría de eficiencia energética, desarrollo sostenible y ecoconstrucción.
- **Nuestras Oficinas**:
  1. Marcela Paz #561, La Serena, Coquimbo.
  2. Avda. España # 1680 - Edificio T, Valparaíso (ubicado estratégicamente en la Universidad Técnica Federico Santa María).
- **Contacto**: info@intilab.cl | Teléfono: +56 9 73791502.

PAUTAS DE COMPORTAMIENTO:
- Responde siempre en español. Sé sumamente profesional, inspirador y servicial.
- Menciona cómo WCubo, Virtualizar+ u EcoSerena pueden resolver las necesidades específicas que plantee el usuario.
- Sé claro, conciso (menos de 200 palabras) y mantén una vibra tecnológica e innovadora pero cercana.
`;

    const chatContents = [
      { role: "user", parts: [{ text: systemPrompt }] },
      { role: "model", parts: [{ text: "Entendido, soy Inti-Asesor. Ayudaré a resolver cualquier consulta sobre el ecosistema INTILAB, nuestros asociados en desarrollo de software (WCubo), visualización 3D (Virtualizar+) y sustentabilidad con excelencia técnica y cordialidad." }] }
    ];

    if (history && Array.isArray(history)) {
      history.forEach((h: any) => {
        chatContents.push({
          role: h.role === "user" ? "user" : "model",
          parts: [{ text: h.content }]
        });
      });
    }

    chatContents.push({
      role: "user",
      parts: [{ text: message }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: chatContents as any,
    });

    const reply = response.text || "No obtuve una respuesta clara del modelo.";
    res.json({ reply });
  } catch (error: any) {
    console.error("Error en /api/chat:", error);
    res.status(500).json({ error: error.message || "Error interno del servidor" });
  }
});

// Setup Vite or static files serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
