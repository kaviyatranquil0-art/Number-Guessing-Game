from fastapi import FastAPI, Request, Response
from fastapi.responses import RedirectResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from pathlib import Path
from uuid import uuid4
from game import check_guess, restart_game

app = FastAPI()


class GuessRequest(BaseModel):
    guess: int


def get_session_id(request: Request, response: Response):

    session_id = request.cookies.get("session_id")

    if not session_id:
        session_id = str(uuid4())

        response.set_cookie(
            key="session_id",
            value=session_id,
            httponly=True,
            samesite="lax"
        )

    return session_id


@app.get("/")
def home():
    return RedirectResponse(url="/play/")


@app.post("/guess")
def guess_number(
    data: GuessRequest,
    request: Request,
    response: Response
):
    session_id = get_session_id(request, response)

    result = check_guess(data.guess, session_id)

    return {"message": result}


@app.post("/restart")
def restart(request: Request, response: Response):

    session_id = get_session_id(request, response)

    result = restart_game(session_id)

    return {"message": result}


frontend_path = Path(__file__).parent / "frontend"

app.mount(
    "/play",
    StaticFiles(directory=frontend_path, html=True),
    name="frontend"
)