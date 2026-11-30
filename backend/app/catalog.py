"""Single source of truth for the check-in form.

The backend validates submitted answers against this definition and exposes it
at GET /check-in-catalog so the frontend renders the same scales and items.

Every scale goes from 1 (lowest) to 5 (highest); `levels` holds the five labels.
"""

SCALE_MIN = 1
SCALE_MAX = 5

# Required, shown at the top of the form.
MOOD_SCALE: dict = {
    "key": "mood",
    "label": "¿Cómo estuvo tu ánimo hoy?",
    "levels": ["Muy mal", "Mal", "Normal", "Bien", "Muy bien"],
}

CATEGORIES: list[dict] = [
    {
        "key": "state",
        "label": "Estado físico y emocional",
        "scales": [
            {
                "key": "energy",
                "label": "Nivel de energía",
                "levels": ["Muy baja", "Baja", "Normal", "Alta", "Muy alta"],
            },
        ],
        "items": [
            {"key": "tired", "label": "Cansada"},
            {"key": "sad", "label": "Triste"},
        ],
    },
    {
        "key": "body",
        "label": "Cuerpo y movimiento",
        "scales": [],
        "items": [
            {"key": "gym", "label": "Gym"},
            {"key": "walk", "label": "Caminar"},
            {"key": "sun", "label": "Tomar sol"},
            {"key": "showered", "label": "Bañada"},
            {"key": "stretch", "label": "Estirar"},
        ],
    },
    {
        "key": "sleep",
        "label": "Sueño y descanso",
        "scales": [
            {
                "key": "sleep",
                "label": "¿Cómo dormí?",
                "levels": ["Muy mal", "Mal", "Normal", "Bien", "Muy bien"],
            },
        ],
        "items": [
            {"key": "bedtime_met", "label": "Hora de dormir cumplida"},
            {"key": "no_screens_before_bed", "label": "Sin pantallas antes de dormir"},
        ],
    },
    {
        "key": "food",
        "label": "Alimentación e hidratación",
        "scales": [
            {
                "key": "food",
                "label": "¿Cómo comí?",
                "levels": ["Muy mal", "Mal", "Normal", "Bien", "Muy bien"],
            },
            {
                "key": "water",
                "label": "¿Cuánta agua tomé?",
                "levels": ["Casi nada", "Poca", "Normal", "Bastante", "Mucha"],
            },
        ],
        "items": [
            {"key": "fruit", "label": "Comí fruta"},
            {"key": "protein", "label": "Comí proteína"},
            {"key": "overate", "label": "Comí en exceso"},
        ],
    },
    {
        "key": "health",
        "label": "Salud y medicación",
        "scales": [],
        "items": [
            {"key": "melatonin", "label": "Melatonina"},
            {"key": "creatine", "label": "Creatina"},
            {"key": "viostrol", "label": "Viostrol"},
            {"key": "supradyn", "label": "Supradyn"},
            {"key": "regular_meds", "label": "Med. regular"},
            {"key": "period", "label": "Menstruando"},
            {"key": "ear_pain", "label": "Dolor de oído"},
            {"key": "headache", "label": "Cefalea"},
        ],
    },
    {
        "key": "home",
        "label": "Hogar",
        "scales": [],
        "items": [
            {"key": "clean_mirror_bathroom", "label": "Lavar espejo y baño"},
            {"key": "wash_kitchen", "label": "Lavar cocina"},
            {"key": "laundry", "label": "Lavar ropa"},
            {"key": "mop_floors", "label": "Limpiar pisos"},
            {"key": "water_plants", "label": "Regar plantas"},
            {"key": "make_bed", "label": "Tender la cama"},
            {"key": "take_out_trash", "label": "Sacar la basura"},
        ],
    },
    {
        "key": "learning",
        "label": "Aprendizaje",
        "scales": [],
        "items": [
            {"key": "study", "label": "Estudiar"},
            {"key": "read", "label": "Leer"},
            {"key": "english_podcast", "label": "Podcast / practicar inglés"},
            {"key": "driving_practice", "label": "Práctica de manejo"},
            {"key": "review_vocab", "label": "Repasar vocabulario"},
        ],
    },
    {
        "key": "social",
        "label": "Social y ocio",
        "scales": [],
        "items": [
            {"key": "friends", "label": "Amigos"},
            {"key": "play", "label": "Jugar"},
            {"key": "family", "label": "Hablar con familia"},
            {"key": "enjoyed", "label": "Hacer algo que disfruté"},
        ],
    },
]

ITEM_KEYS: set[str] = {item["key"] for category in CATEGORIES for item in category["items"]}
SCALE_KEYS: set[str] = {scale["key"] for category in CATEGORIES for scale in category["scales"]}
