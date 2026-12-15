import random

sessions = {}


def create_game(session_id):

    sessions[session_id] = random.randint(1, 100)


def check_guess(user_input, session_id):

    if session_id not in sessions:
        create_game(session_id)

    secret_number = sessions[session_id]

    if user_input < 1 or user_input > 100:
        return "Invalid number. Enter between 1 and 100"

    elif user_input > secret_number:
        return "The number is lesser"

    elif user_input < secret_number:
        return "The number is higher"

    else:
        return "You guessed the correct number"


def restart_game(session_id):

    create_game(session_id)

    return "New game started!"