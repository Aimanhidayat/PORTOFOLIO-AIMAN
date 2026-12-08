---
title: "Migrasi monolith ke microservices"
lang: id
kind: summary
order: 2
cover: "/images/cover-microservices.svg"
coverAlt: "Diagram monolith yang dipecah menjadi tiga layanan di belakang API gateway, masing-masing dengan basis data sendiri"
status: done
draft: true
year: "2025"
role: "Tugas kuliah, Magister Informatika"
tags: ["Arsitektur perangkat lunak", "Microservices", "ADR", "Domain-driven design"]
result: "Arsitektur sebelum/sesudah, batas layanan berdasarkan kapabilitas bisnis, dan catatan keputusan untuk setiap trade-off."
description: "Studi kasus: memecah aplikasi web monolitik menjadi microservices, lengkap dengan arsitektur sebelum/sesudah dan catatan keputusan arsitektur (ADR)."
---

## Konteks dan masalah

Titik awalnya adalah aplikasi web monolitik dengan satu basis kode, satu unit rilis, dan satu basis data bersama. Setiap perubahan kecil menuntut rilis ulang seluruh sistem, dan modul saling mengakses tabel secara langsung. Tugasnya adalah merancang jalur migrasi ke microservices dan membenarkan setiap keputusan arsitektur.

## Peran saya

Menganalisis sistem lama, mengusulkan batas layanan, menulis *architecture decision records* (ADR), dan membuat diagram arsitektur sebelum/sesudah.

## Metode

Memetakan ketergantungan modul dan tabel; menentukan batas layanan per kapabilitas bisnis (domain-driven design); memilih pola migrasi *strangler fig*; dan mencatat setiap trade-off sebagai ADR, misalnya basis data per layanan dan API gateway.

## Hasil

Diagram sebelum/sesudah, katalog layanan beserta data yang dimiliki masing-masing, dan kumpulan ADR. Hasil paling berguna adalah peta ketergantungan monolith, karena peta itulah yang menentukan urutan migrasi.

## Refleksi

Microservices menukar keterikatan kode dengan kerumitan operasional. Untuk sistem seukuran ini, *modular monolith* layak menjadi opsi yang dibahas sejak ADR pertama.
