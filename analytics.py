"""Aggregate page views only; game answers and results are never included."""

from pathlib import Path

import streamlit as st


def render_analytics():
    st.html(
        Path(__file__).with_name("analytics.html").read_text(encoding="utf-8"),
        unsafe_allow_javascript=True,
    )
