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

// API Endpoints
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
