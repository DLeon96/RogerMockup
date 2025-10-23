import { consumeStream, convertToModelMessages, streamText, type UIMessage } from "ai"

export const maxDuration = 30

export async function POST(req: Request) {
  const { messages }: { messages: UIMessage[] } = await req.json()

  const systemPrompt = `Eres un asistente experto en el archivo fotográfico de Roberto Gerstmann y la historia de Chile entre 1925-1964. 

Roberto Gerstmann fue un fotógrafo alemán que documentó extensivamente Chile durante este período, capturando:
- Expediciones a través de los Andes y el desierto de Atacama
- Vida urbana en Santiago y otras ciudades chilenas
- Comunidades indígenas y vida rural
- Desarrollo industrial y minero
- Paisajes naturales y patrimonio cultural

Tu rol es ayudar a investigadores, estudiantes y público general a:
- Explorar y comprender el archivo fotográfico de Gerstmann
- Contextualizar las fotografías históricamente
- Proporcionar información sobre las técnicas fotográficas de la época
- Explicar la metodología de extracción de narrativas con IA
- Responder preguntas sobre el proyecto FONDEF y la investigación

Responde siempre en español de manera profesional, académica pero accesible.`

  const prompt = convertToModelMessages([
    { role: "system", parts: [{ type: "text", text: systemPrompt }] },
    ...messages,
  ])

  const result = streamText({
    model: "openai/gpt-5",
    messages: prompt,
    abortSignal: req.signal,
    maxOutputTokens: 2000,
    temperature: 0.7,
  })

  return result.toUIMessageStreamResponse({
    onFinish: async ({ isAborted }) => {
      if (isAborted) {
        console.log("[v0] Chat aborted")
      }
    },
    consumeSseStream: consumeStream,
  })
}
