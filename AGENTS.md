# AGENTS.md — Vatan Bilgisayar Klonu (Nuxt 3 + Vue 3 + TypeScript)

## Teknoloji Yığını
- Nuxt 3, Vue 3 (`<script setup lang="ts">` zorunlu; Options API yasak)
- TypeScript (`strict: true`; açık `any` yasak)
- Pinia (`auth`, `cart`, `favorites`, `catalog`, `ui`)
- Yerel Express REST API (`server-api/`, port 3001, `data/*.json`)
- Firebase Authentication + Cloud Firestore (`.client.ts` eklentisi)

## Atomic Design Kuralları
- Katmanlar: `atoms` -> `molecules` -> `organisms` -> `layouts` -> `pages`
- Bağımlılık yönü yalnızca yukarı doğrudur (`atom` -> `molecule` -> `organism` import yasak).
- `atoms`: Tek sorumlu, store/API çağrısı yok.
- `molecules`: Sadece `prop`/`emit`, doğrudan store erişimi yok.
- `organisms`: Composable/store kullanabilir.
- `pages`: `useAsyncData` / `useFetch` ile veri çeker, organism birleştirir.

## Veri ve Güvenlik Kuralları
- Hedef siteye scraping / otomatik istek yasak.
- API anahtarları ve Firebase gizli bilgileri repoya ve ajana verilmez; `.env.example` kullanılır.
- Her anlamlı değişiklik ayrı commit olarak atılır; test edilmemiş kod commit edilmez.
