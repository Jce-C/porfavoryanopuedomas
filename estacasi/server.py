#!/usr/bin/env python3
from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
from google import genai

app = Flask(__name__, static_folder='.')
CORS(app)

GEMINI_API_KEY = os.environ.get('GEMINI_API_KEY')
if not GEMINI_API_KEY:
    raise ValueError(
        "ERROR: GEMINI_API_KEY no encontrada en las variables de entorno.\n"
        "Por favor, configura tu clave API de Gemini en Replit Secrets.\n"
        "Obtén tu clave gratis en: https://aistudio.google.com/apikey"
    )

client = genai.Client(api_key=GEMINI_API_KEY)

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

@app.route('/api/generate-context', methods=['POST'])
def generate_context():
    try:
        data = request.get_json()
        print(f"[DEBUG] Datos recibidos: {data}")
        datos = data.get('datos', [])
        
        if not datos:
            print("[DEBUG] No se proporcionaron datos")
            return jsonify({'error': 'No se proporcionaron datos'}), 400
        
        try:
            datos_numericos = [float(d) for d in datos]
            min_val = min(datos_numericos)
            max_val = max(datos_numericos)
            cantidad = len(datos_numericos)
            
            son_enteros = all(d == int(d) for d in datos_numericos)
            tipo_numero = "enteros" if son_enteros else "decimales"
            
            datos_str = ', '.join(map(str, datos[:20]))
            if len(datos) > 20:
                datos_str += '...'
            
            print(f"[DEBUG] Análisis: {cantidad} valores, rango {min_val}-{max_val}, tipo {tipo_numero}")
            
            prompt = f"""Genera un contexto narrativo realista de 2-3 oraciones para estos datos estadísticos:
- Rango: {min_val} a {max_val}
- Cantidad: {cantidad} valores
- Tipo: {tipo_numero}

Crea un escenario empresarial, educativo o de investigación en Riohacha/La Guajira que explique QUÉ se está midiendo y POR QUÉ.

Ejemplo del estilo deseado:
"Una empresa de logística en Riohacha está auditando los tiempos de entrega de sus motorizados para optimizar las rutas. Se tomó una muestra aleatoria de los pedidos entregados durante la última hora pico."

Genera un contexto similar apropiado para estos datos. NO uses puntos suspensivos."""
            
            print("[DEBUG] Llamando a Gemini (GRATIS)...")
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt
            )
            
            context = response.text.strip() if response.text else "Conjunto de datos para análisis."
            print(f"[DEBUG] Contexto generado: {context}")
            return jsonify({'context': context})
        except Exception as inner_e:
            print(f"[DEBUG] Error procesando datos numéricos: {inner_e}")
            datos_str = ', '.join(map(str, datos[:20]))
            if len(datos) > 20:
                datos_str += '...'
            
            prompt = f"""Genera un contexto narrativo realista de 2-3 oraciones para estos datos cualitativos: {datos_str}

Crea un escenario empresarial, educativo o de investigación en Riohacha/La Guajira que explique QUÉ se está midiendo y POR QUÉ.

Ejemplo: "El departamento de recursos humanos de la Universidad de La Guajira realizó una encuesta de satisfacción laboral entre sus docentes. Los datos recopilados ayudarán a identificar áreas de mejora en el ambiente de trabajo."

Genera un contexto similar apropiado para estos datos cualitativos."""
            
            print("[DEBUG] Llamando a Gemini para datos cualitativos (GRATIS)...")
            response = client.models.generate_content(
                model="gemini-2.5-flash",
                contents=prompt
            )
            
            context = response.text.strip() if response.text else "Datos para análisis."
            print(f"[DEBUG] Contexto generado (cualitativo): {context}")
            return jsonify({'context': context})
        
    except Exception as e:
        print(f"[ERROR] Error en generate_context: {str(e)}")
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e)}), 500

@app.route('/api/generate-analysis', methods=['POST'])
def generate_analysis():
    try:
        data = request.get_json()
        stats = data.get('stats', {})
        context = data.get('context', '')
        datos = data.get('datos', [])
        
        datos_str = ', '.join(map(str, datos[:15]))
        if len(datos) > 15:
            datos_str += '...'
        
        from collections import Counter
        
        datos_list = list(datos)
        counter = Counter(datos_list)
        freq_info = ", ".join([f"{val} aparece {count} {'vez' if count == 1 else 'veces'}" for val, count in counter.most_common(5)])
        
        prompt = f"""Contexto: {context}

Datos completos: {datos_str}
Frecuencias: {freq_info}

Estadísticas calculadas:
- Media: {stats.get('media')}
- Mediana: {stats.get('mediana')}
- Moda: {stats.get('moda')}
- Rango: {stats.get('rango')}
- Desviación estándar: {stats.get('desviacion')}

Genera una conclusión narrativa detallada de 3-5 oraciones al estilo de este ejemplo:

"Los resultados mostraron que la gran mayoría, un total de seis entregas, se realizaron en exactamente 15 minutos. Hubo un grupo rápido de cuatro pedidos que llegaron en apenas 10 minutos. Sin embargo, debido al tráfico en el centro, tres entregas tardaron 25 minutos y dos pedidos más lejanos demoraron 30 minutos. Finalmente, hubo un único caso excepcional de una entrega express que tardó solo 5 minutos."

Analiza los datos reales y genera una conclusión similar que:
1. Mencione las frecuencias más importantes
2. Explique patrones observados
3. Destaque valores extremos o inusuales
4. Use lenguaje narrativo y profesional

NO repitas las estadísticas básicas, enfócate en contar la historia de los datos."""
        
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )
        
        analysis = response.text.strip() if response.text else "Análisis completado."
        return jsonify({'analysis': analysis})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/chat', methods=['POST'])
def chat():
    try:
        data = request.get_json()
        message = data.get('message', '')
        chat_history = data.get('history', [])
        analysis_context = data.get('analysisContext')
        
        system_instruction = """Eres un asistente de estadística amigable y útil. Ayudas a los usuarios a entender:
1. Cómo usar la aplicación de análisis estadístico
2. Qué significan las diferentes estadísticas (media, mediana, moda, etc.)
3. Cómo interpretar los gráficos

Responde de forma clara, concisa y amigable. Usa un lenguaje sencillo sin tecnicismos innecesarios."""
        
        if analysis_context:
            system_instruction += f"\n\nDatos del análisis actual:\n{analysis_context}"
        
        chat_messages = "\n".join([f"{msg['role']}: {msg['content']}" for msg in chat_history[-10:]])
        full_prompt = f"{system_instruction}\n\nHistorial de conversación:\n{chat_messages}\n\nUsuario: {message}\n\nAsistente:"
        
        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=full_prompt
        )
        
        reply = response.text.strip() if response.text else "Lo siento, no pude procesar tu mensaje."
        return jsonify({'reply': reply})
        
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.after_request
def add_header(response):
    response.headers['Cache-Control'] = 'no-cache, no-store, must-revalidate'
    response.headers['Pragma'] = 'no-cache'
    response.headers['Expires'] = '0'
    return response

if __name__ == "__main__":
    PORT = 5000
    print(f"Server running at http://0.0.0.0:{PORT}/")
    app.run(host="0.0.0.0", port=PORT, debug=False)
