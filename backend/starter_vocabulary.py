"""The first ASL Vision vocabulary batch and its original English examples."""

# Each entry contains the meaning, a written English example, and a usage note.
STARTER_TOPICS = {
    "Greetings & courtesy": {
        "HELLO": (
            "A greeting when you see or meet someone.",
            "Hello! My name is Maya.",
            "Use it to start a conversation or acknowledge someone you see.",
        ),
        "GOODBYE": (
            "A farewell when you or someone else is leaving.",
            "Goodbye! See you tomorrow.",
            "Use it at the end of a visit or conversation.",
        ),
        "WHAT’S UP?": (
            "A casual greeting or a question about what is happening.",
            "Hey, what’s up?",
            "Use it with a friend to say hello or ask what’s going on.",
        ),
        "NICE TO MEET YOU": (
            "A friendly response to meeting someone for the first time.",
            "Hi, I’m Maya. Nice to meet you.",
            "Use it during an introduction.",
        ),
        "PLEASE": (
            "A polite way to make a request.",
            "Please wait here.",
            "Use it when asking someone to do something.",
        ),
        "THANK YOU": (
            "An expression of gratitude.",
            "Thank you for helping me.",
            "Use it when someone helps you or gives you something.",
        ),
        "SORRY": (
            "An apology or expression of regret.",
            "I’m sorry I missed our meeting.",
            "Use it when acknowledging a mistake or an inconvenience.",
        ),
    },
    "Questions & clarification": {
        "WHO": (
            "Asks for a person’s identity.",
            "Who is your teacher?",
            "Use it when you want to know which person someone means.",
        ),
        "WHAT": (
            "Asks for information about a thing or idea.",
            "What is that?",
            "Use it to identify something or ask for an explanation.",
        ),
        "WHERE": (
            "Asks about a location.",
            "Where is the classroom?",
            "Use it when asking where someone or something is.",
        ),
        "AGAIN": (
            "Another time or one more time.",
            "Could you show me that again?",
            "Use it when you want someone to repeat a sign or an action.",
        ),
        "SLOW": (
            "Moving or happening at a low speed.",
            "Could you sign more slowly?",
            "Use it when you need someone to reduce their signing speed.",
        ),
        "DON’T UNDERSTAND": (
            "Tells someone you haven’t understood what they said or signed.",
            "I don’t understand the last part.",
            "Use it to signal that you need clarification or another example.",
        ),
    },
    "People & introductions": {
        "NAME": (
            "The word or label used to identify someone or something.",
            "What is your name?",
            "Use it when introducing yourself or asking how to address someone.",
        ),
        "FRIEND": (
            "A person you know and have a personal connection with.",
            "My friend is in this class.",
            "Use it when talking about someone you’re friends with.",
        ),
        "FAMILY": (
            "The people someone considers their family.",
            "My family is visiting this weekend.",
            "Use it when talking about relatives or the people you consider family.",
        ),
        "STUDENT": (
            "A person who studies or attends a class.",
            "I’m a student at USC.",
            "Use it when introducing yourself as a learner or talking about classmates.",
        ),
        "TEACHER": (
            "A person who teaches.",
            "Our teacher showed us a new sign.",
            "Use it when referring to an instructor.",
        ),
    },
    "Everyday needs": {
        "HELP": (
            "Assistance with a task or problem.",
            "Can you help me carry this?",
            "Use it when asking for or offering assistance.",
        ),
        "WANT": (
            "To desire something or feel like doing something.",
            "I want to try that.",
            "Use it to express a preference or desire.",
        ),
        "NEED": (
            "To require something.",
            "I need a pencil for class.",
            "Use it when something is necessary.",
        ),
        "WATER": (
            "The liquid we drink and use in daily life.",
            "Can I have some water?",
            "Use it when asking for a drink or talking about water.",
        ),
        "BATHROOM": (
            "A room with a toilet or a place to use the restroom.",
            "Where is the bathroom?",
            "Use it when asking for directions to the restroom.",
        ),
    },
    "School & daily life": {
        "CLASS": (
            "A scheduled group lesson or meeting for a course.",
            "My class starts at ten.",
            "Use this meaning when talking about a class you attend or teach.",
        ),
        "HOMEWORK": (
            "Schoolwork assigned to complete outside class.",
            "I finished my homework before dinner.",
            "Use it when talking about assignments you complete on your own time.",
        ),
        "LEARN": (
            "To gain knowledge or pick up a skill.",
            "I’m learning ASL this semester.",
            "Use it when talking about acquiring a new skill or understanding.",
        ),
        "WORK": (
            "A job or the activity of doing a task.",
            "I work on Saturdays.",
            "Use it when talking about a job or doing work.",
        ),
        "FINISH": (
            "To bring something to an end or complete it.",
            "Did you finish the assignment?",
            "Use this meaning when asking whether a task is complete.",
        ),
    },
}

STARTER_ALIASES = {
    "THANK YOU": ("thanks",),
    "WHAT’S UP?": ("what’s going on", "what’s happening"),
    "AGAIN": ("repeat",),
    "SLOW": ("slowly",),
    "DON’T UNDERSTAND": ("I don’t understand",),
    "BATHROOM": ("restroom", "toilet"),
}
