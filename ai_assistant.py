# -*- coding: utf-8 -*-
"""
========================================================
أكاديمية العباقرة الصغار - المعلم الذكي (الأستاذ نبيه)
Smart Virtual Tutor Powered by Google Gemini API
========================================================
المنهاج الجزائري - السنة الخامسة ابتدائي (الجيل الثاني)
"""

import os
import json
import sys
from pathlib import Path

# استيراد حزمة Google GenAI الرسمية
try:
    from google import genai
    from google.genai import types
except ImportError:
    print("تنبيه: حزمة google-genai غير مثبتة. يمكنك تثبيتها عبر الأمر:")
    print("pip install google-genai")
    genai = None
    types = None

# مسار مجلد البيانات وملف المنهاج
BASE_DIR = Path(__file__).resolve().parent
CURRICULUM_PATH = BASE_DIR / "js" / "data" / "curriculum.json"

# استخراج مفتاح API من البيئة أو متغير محلي
API_KEY = os.environ.get("GEMINI_API_KEY", "")

# تهيئة عميل Gemini
client = genai.Client(api_key=API_KEY) if (genai and API_KEY) else None


def load_lessons_from_db(subject_id: str = None) -> str:
    """
    تحميل نصوص وقواعد الدروس من قاعدة بيانات المنهاج وتحويلها إلى نص منظم.
    """
    if not CURRICULUM_PATH.exists():
        return "منهاج السنة الخامسة ابتدائي - الجيل الثاني"

    with open(CURRICULUM_PATH, "r", encoding="utf-8") as f:
        data = json.load(f)

    subjects = data.get("subjects", [])
    if subject_id:
        subjects = [s for s in subjects if s.get("id") == subject_id]

    formatted_lessons = []
    for sub in subjects:
        sub_name = sub.get("name", "")
        formatted_lessons.append(f"\n==========================================")
        formatted_lessons.append(f"مادة: {sub_name}")
        formatted_lessons.append(f"==========================================")
        
        for unit in sub.get("units", []):
            unit_title = unit.get("title", "")
            formatted_lessons.append(f"\n[{unit_title}]")
            
            for lesson in unit.get("lessons", []):
                title = lesson.get("title", "")
                summary = lesson.get("summary", "")
                rules = lesson.get("rules", [])
                examples = lesson.get("examples", [])
                teacher_tip = lesson.get("teacherTip", "")
                practice = lesson.get("practice", "")
                
                lesson_text = [f"• درس: {title}"]
                if summary:
                    lesson_text.append(f"  - الخلاصة: {summary}")
                if rules:
                    lesson_text.append(f"  - القواعد: " + " | ".join(rules))
                if examples:
                    ex_list = [f"{ex.get('sentence', '')} (الشرح: {ex.get('explanation', '')})" for ex in examples]
                    lesson_text.append(f"  - أمثلة توضيحية: " + " | ".join(ex_list))
                if teacher_tip:
                    lesson_text.append(f"  - نصيحة الأستاذ: {teacher_tip}")
                if practice:
                    lesson_text.append(f"  - تمرين تطبيقي: {practice}")
                
                formatted_lessons.append("\n".join(lesson_text))

    return "\n\n".join(formatted_lessons)


def ask_lesson_assistant(student_question: str, lessons_from_db: str, model_name: str = "gemini-3.5-flash-lite") -> str:
    """
    المعلم الذكي: يجيب عن سؤال التلميذ بالاعتماد الحصري على نصوص الدروس المرفقة مع ميزة التبديل التلقائي في حال الضغط.
    """
    global client
    if not client:
        api_key = os.environ.get("GEMINI_API_KEY", "")
        if not api_key:
            raise ValueError("يرجى تعيين مفتاح GEMINI_API_KEY للاستفادة من المعلم الذكي.")
        client = genai.Client(api_key=api_key)

    system_instruction = (
        "أنت مساعد تعليمي لتلاميذ السنة الخامسة ابتدائي في الجزائر. "
        "أجب عن سؤال التلميذ بالاعتماد الحصري على نصوص الدروس المرفقة أدناه. "
        "استخدم لغة عربية واضحة ومبسطة ومحفزة. "
        "إذا لم تجد الإجابة في الدروس، اعتذر بلطف وأخبره أن السؤال خارج محتوى الدرس المقترح."
    )
    
    prompt = f"نصوص الدروس من المنصة:\n{lessons_from_db}\n\nسؤال التلميذ:\n{student_question}"
    
    # قائمة النماذج الاحتياطية لضمان الاستجابة حتى أثناء ذروة الضغط
    candidate_models = [model_name, "gemini-3.5-flash-lite", "gemini-3.8-flash", "gemini-4-hydrogen"]
    seen = set()
    unique_candidates = [m for m in candidate_models if not (m in seen or seen.add(m))]

    last_exc = None
    for m in unique_candidates:
        try:
            response = client.models.generate_content(
                model=m,
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=system_instruction,
                    temperature=0.2,  # درجة حرارة منخفضة لمنع التأليف والالتزام بالنص
                ),
            )
            return response.text
        except Exception as e:
            err_msg = str(e).lower()
            last_exc = e
            if "high demand" in err_msg or "overloaded" in err_msg or "503" in err_msg or "429" in err_msg:
                print(f"⚠️ النموذج {m} يواجه ضغطاً، جاري التبديل للنموذج البديل...")
                continue
            else:
                raise e

    if last_exc:
        raise last_exc
    return "عذراً يا بني، لم أتمكن من الحصول على إجابة في الوقت الحالي."


def interactive_cli():
    """
    واجهة سطر أوامر تفاعلية لتجربة المعلم الذكي مباشرة.
    """
    print("=" * 60)
    print("🎓 مرحباً بك في المعلم الذكي (الأستاذ نبيه) - أكاديمية العباقرة الصغار")
    print("🇩🇿 المنهاج الجزائري - السنة الخامسة ابتدائي (الجيل الثاني)")
    print("=" * 60)

    api_key = os.environ.get("GEMINI_API_KEY", "")
    if not api_key:
        api_key = input("أدخل مفتاح Gemini API الخاص بك (أو اضغط Enter إذا تم تعيينه في متغيرات البيئة): ").strip()
        if api_key:
            os.environ["GEMINI_API_KEY"] = api_key

    print("\nجارٍ تحميل نصوص المنهاج وقواعد الدروس من المنصة...")
    lessons = load_lessons_from_db()
    print("✅ تم تحميل نصوص الدروس بنجاح!")
    print("يمكنك الآن طرح أي سؤال (اكتب 'خروج' للإنهاء):\n")

    while True:
        try:
            q = input("\n👦 سؤال التلميذ: ").strip()
            if not q:
                continue
            if q.lower() in ["خروج", "exit", "quit"]:
                print("مع السلامة وبالتوفيق يا بطل! 🌟")
                break

            print("\n👨‍🏫 الأستاذ نبيه يراجع الدروس ويجيب...")
            ans = ask_lesson_assistant(q, lessons)
            print(f"\n{ans}\n")
            print("-" * 60)
        except Exception as e:
            print(f"❌ حدث خطأ: {e}")


if __name__ == "__main__":
    interactive_cli()
