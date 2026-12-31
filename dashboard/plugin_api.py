"""Backend for the Stave page in Hermes Desktop, mounted at ``/api/plugins/stave/``.

It serves the inbox of pieces the agent opened with ``stave_open`` (files under
``<hermes home>/plugin-data/stave/inbox/``) and removes each one once the page has taken it.
"""

from __future__ import annotations

import importlib.util
import sys
from pathlib import Path

from fastapi import APIRouter, HTTPException

PLUGIN_DIR = Path(__file__).resolve().parent.parent

# Always from the file: Hermes runs this one again after an update.
_spec = importlib.util.spec_from_file_location("hermes_stave_inbox", PLUGIN_DIR / "inbox.py")
_inbox_module = importlib.util.module_from_spec(_spec)
sys.modules["hermes_stave_inbox"] = _inbox_module
_spec.loader.exec_module(_inbox_module)

routes = APIRouter()
# What Hermes hands build_router. Its ``services`` belong to the profile of the current request.
_dashboard = None


class _Backend:
    """Hermes mounts the router ``build_router`` returns."""

    def build_router(self, dashboard):
        global _dashboard
        _dashboard = dashboard
        return routes


dashboard_backend = _Backend()


def _data_dir() -> Path:
    """The data folder of the profile this request is for."""
    try:
        path = _dashboard.services.data_dir
    except RuntimeError as exc:  # the plugin is not switched on in that profile
        raise HTTPException(404, str(exc)) from None
    return _inbox_module.make_data_dir(path)


@routes.get("/inbox")
def inbox() -> dict:
    return {"pieces": _inbox_module.Inbox(_data_dir()).list()}


@routes.post("/inbox/{piece_id}/ack")
def ack(piece_id: str) -> dict:
    return {"removed": _inbox_module.Inbox(_data_dir()).ack(piece_id)}
