---
title: "Migrating a monolith to microservices"
lang: en
kind: full
order: 2
cover: "/images/cover-microservices.svg"
coverAlt: "Diagram of a monolith split into three services behind an API gateway, each with its own database"
status: done
draft: true
year: "2025"
role: "Course project, Master's in Informatics"
tags: ["Software architecture", "Microservices", "ADR", "Domain-driven design"]
result: "Before/after architecture, service boundaries by business capability, and decision records for each trade-off."
description: "Case study: decomposing a monolithic web application into microservices, with before/after architecture and architecture decision records."
# TODO(Aiman) before release:
# - Name the actual system and its domain (e.g. academic records, e-commerce).
# - State whether this was solo or team work and exactly which parts you owned.
# - Replace the generic service names below with the real ones.
# - Add the before/after diagrams as images in public/images/ (SVG or optimised PNG,
# with alt text) and reference them in the Outcome section.
# - Add numbers only if you measured them (e.g. build time, deploy frequency).
# - Remove `draft: true` once verified.
# TODO(Aiman): adjust to the real division of work.
---

## Context and problem

The starting point was a monolithic web application: one codebase, one deployment unit, and one shared database. It worked, but every change, however small, meant rebuilding and redeploying the whole system. Modules reached into each other's tables directly, so a schema change in one feature could silently break another.

The assignment was to design a migration path to a microservice architecture and to justify each architectural decision, not just to produce a target diagram.

## My role

I analysed the existing system, proposed the service boundaries, wrote the architecture decision records (ADRs), and produced the before/after architecture diagrams.

## Method

**1. Map the monolith.** I listed the modules, the tables each one read and wrote, and the calls between them. The goal was to find where the coupling actually was, rather than where the folder structure suggested it would be.

**2. Draw boundaries by business capability.** Following domain-driven design, each candidate service had to own one business capability and its data. Modules that shared a table but served different capabilities were flagged for splitting; modules that always changed together stayed together.

**3. Choose a migration pattern.** Instead of a rewrite, I used the *strangler fig* approach: a routing layer sits in front of the monolith, and capabilities move out one at a time while the rest keeps running.

**4. Record every trade-off as an ADR.** Each decision was written down with its context, the options considered, the choice, and the consequences. Examples:

| Decision | Chosen option | Main trade-off |
| --- | --- | --- |
| Data ownership | Database per service | Independence vs. harder cross-service queries |
| Entry point | API gateway | Single front door vs. one more component to run |
| Service communication | Synchronous HTTP first, events where coupling hurts | Simplicity vs. availability under failure |
| Migration | Strangler fig, one capability at a time | Lower risk vs. a longer transition |

## Outcome

The deliverables were a before/after architecture view, a service catalogue with the capability and data each service owns, and a set of ADRs explaining why the target looks the way it does.

The most useful result was not the target diagram but the dependency map of the monolith. It showed which split would be cheap and which would require untangling shared data first, which in turn set the migration order.

## Reflection

Microservices are not free. They trade code-level coupling for operational complexity: more deployments, network failures, and distributed data. For a system of this size, a well-structured *modular monolith* would be a legitimate alternative, and I would now present it explicitly as an option in the first ADR rather than treating microservices as a given.

If I did this again, I would also define how each service is observed (logs, metrics, tracing) before splitting anything, because debugging across services without that is guesswork.
