---
title: "A taxonomy of e-government research"
lang: en
kind: full
order: 3
cover: "/images/cover-taxonomy.svg"
coverAlt: "Taxonomy tree of e-government research with four dimensions: interaction, focus, method, and context"
status: done
draft: true
year: "2025"
role: "Course project, Master's in Informatics"
tags: ["E-government", "Literature review", "Taxonomy", "Research methods"]
result: "A classification framework for e-government studies, with explicit coding rules and a traceable literature base."
description: "Case study: building a classification framework for e-government research, from search protocol and coding rules to a mapped literature base."
# TODO(Aiman) before release:
# - Add the real numbers: databases searched, search string, years covered,
# papers screened and papers included. Show them as metrics in the frontmatter.
# - Replace the example dimensions below with the dimensions you actually used.
# - Link to the full reference list (e.g. a public Zotero group or a PDF/CSV in public/).
# - Remove `draft: true` once verified.
# TODO(Aiman): adjust to the real division of work.
---

## Context and problem

E-government research is spread across information systems, public administration, and computer science. Each field uses its own vocabulary, so the same topic appears under different names, and a newcomer cannot easily see what has been studied, how, and where the gaps are.

The assignment was to build a taxonomy: a classification framework that sorts studies along meaningful dimensions so the field can be compared and gaps can be found.

## My role

I designed the search protocol, defined the classification dimensions and coding rules, classified the selected studies, and wrote the analysis.

## Method

**1. Search protocol.** Literature was gathered from academic databases with a documented search string and explicit inclusion and exclusion criteria, so the selection can be repeated by someone else.

**2. Dimensions before coding.** Rather than letting categories emerge informally while reading, I fixed the dimensions and the definition of each category first, then refined them in one documented iteration after a pilot set of papers. Examples of dimensions:

| Dimension | Question it answers | Example categories |
| --- | --- | --- |
| Interaction | Who is the service between? | G2C, G2B, G2G |
| Research focus | What aspect is studied? | Adoption, maturity, interoperability, governance |
| Method | How was it studied? | Survey, case study, design science, review |
| Context | Where? | National, local government, cross-country |

**3. Coding rules.** Each dimension came with a decision rule for borderline cases, for example which category wins when a paper studies both adoption and maturity. This made the classification consistent and explainable.

## Outcome

The result is a classification framework, a coded literature base that can be filtered by any dimension, and a short gap analysis of which combinations are crowded and which are barely studied.

The framework later became a tool for my own thesis: it helped me position a study of local-government transition from SPBE to Digital Government against existing research.

## Reflection

The main limitation is that a single coder classified the studies, so there is no inter-rater reliability check. If I repeated the work, I would ask a second person to code a sample independently and report the agreement.

I would also publish the coded dataset alongside the write-up, so that readers can check any classification instead of taking it on trust.
