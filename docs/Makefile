# Compilar documentacion LaTeX a PDF
# Uso:
#   make -C docs pdf              -> estructura-sitio.pdf
#   make -C docs pdf-backend      -> backend-aprender.pdf
#   make -C docs pdf-all          -> ambos

LATEX = pdflatex
DOCS = estructura-sitio backend-aprender semana-1-backend

.PHONY: pdf pdf-backend pdf-semana1 pdf-all clean

pdf: estructura-sitio.pdf

pdf-backend: backend-aprender.pdf

pdf-semana1: semana-1-backend.pdf

pdf-all: $(addsuffix .pdf,$(DOCS))

%.pdf: %.tex
	$(LATEX) -interaction=nonstopmode $<
	$(LATEX) -interaction=nonstopmode $<

clean:
	rm -f $(addsuffix .pdf,$(DOCS))
	rm -f $(addsuffix .aux,$(DOCS))
	rm -f $(addsuffix .log,$(DOCS))
	rm -f $(addsuffix .toc,$(DOCS))
	rm -f $(addsuffix .out,$(DOCS))
