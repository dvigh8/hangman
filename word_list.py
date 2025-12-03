"""
Word lists for the hangman game, categorized by difficulty.
- Easy: 4-6 letter words
- Medium: 7-9 letter words
- Hard: 10+ letter words
"""

import random

WORD_LISTS = {
    'easy': [
        'PYTHON', 'FLASK', 'CODE', 'DATA', 'FILE', 'GAME', 'HTML',
        'JAVA', 'LOOP', 'NODE', 'PAGE', 'SAVE', 'TEST', 'USER',
        'VIEW', 'WEB', 'AJAX', 'ARRAY', 'ASYNC', 'BOOT', 'CACHE',
        'CLASS', 'DEBUG', 'ERROR', 'FLOAT', 'GRAPH', 'HASH', 'INDEX',
        'JSON', 'LINK', 'MEDIA', 'NULL', 'PARSE', 'QUERY', 'ROUTE',
        'SCOPE', 'STACK', 'TABLE', 'UNION', 'VALUE', 'WIDGET', 'XPATH',
        'YIELD', 'ZERO', 'API', 'BUG', 'CSS', 'DOM', 'GIT'
    ],
    
    'medium': [
        'BACKEND', 'COMPILE', 'DATABASE', 'ENCRYPT', 'FRAMEWORK',
        'GATEWAY', 'HOSTING', 'INHERIT', 'JENKINS', 'KEYWORD',
        'LIBRARY', 'MIGRATE', 'NETWORK', 'ONCLICK', 'PACKAGE',
        'QUALITY', 'REFACTOR', 'SESSION', 'TESTING', 'UPGRADE',
        'VERSION', 'WEBHOOK', 'XAMARIN', 'ANGULAR', 'BOOLEAN',
        'CALLBACK', 'DOCKER', 'EXPRESS', 'FIREBASE', 'GITHUB',
        'HANDLER', 'INTEGER', 'JQUERY', 'LAMBDA', 'MODULE',
        'NUMERIC', 'OBJECT', 'POINTER', 'REQUEST', 'RUNTIME',
        'SERVLET', 'TEMPLATE', 'UNICODE', 'VARIABLE', 'WEBPACK',
        'XSERVER', 'CONSOLE', 'DEPLOY', 'EXPORT', 'GLOBAL'
    ],
    
    'hard': [
        'ABSTRACTION', 'BLOCKCHAIN', 'CONCURRENCY', 'DEPLOYMENT',
        'ENCAPSULATION', 'FUNCTIONAL', 'GRAPHQL', 'INHERITANCE',
        'JAVASCRIPT', 'KUBERNETES', 'MIDDLEWARE', 'NOSQL',
        'OPTIMIZATION', 'POLYMORPHISM', 'RECURSION', 'SYNCHRONOUS',
        'TYPESCRIPT', 'VIRTUALIZATION', 'AUTHENTICATION', 'CONFIGURATION',
        'DOCUMENTATION', 'ELASTICSEARCH', 'FRAMEWORKS', 'IMPLEMENTATION',
        'MICROSERVICES', 'NORMALIZATION', 'ORCHESTRATION', 'PROGRAMMING',
        'REFACTORING', 'SCALABILITY', 'TRANSACTION', 'ASYNCHRONOUS',
        'CONTAINERIZATION', 'DEPRECATION', 'INFRASTRUCTURE', 'MAINTENANCE',
        'PERFORMANCE', 'SERIALIZATION', 'TRANSFORMATION', 'BENCHMARKING',
        'COMPILATION', 'DISTRIBUTED', 'ENGINEERING', 'INTEGRATION',
        'PARALLELISM', 'REPOSITORY', 'WEBSOCKET', 'ALGORITHM',
        'ENCRYPTION', 'DEBUGGER'
    ]
}


def get_random_word(difficulty='medium'):
    """
    Returns a random word from the specified difficulty level.
    
    Args:
        difficulty (str): 'easy', 'medium', or 'hard'
    
    Returns:
        str: A random word in uppercase
    """
    if difficulty not in WORD_LISTS:
        difficulty = 'medium'
    
    return random.choice(WORD_LISTS[difficulty])
