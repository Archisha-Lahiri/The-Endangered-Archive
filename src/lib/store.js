// A small browser-only store for everything visitors add.
// Data is kept in localStorage, so it stays on the visitor's own device.
// Swap these functions for Supabase calls later to share data between visitors.
import { useSyncExternalStore } from 'react'
import { LANGUAGES } from '../data/languages'

const KEY = 'endangered-archive:v1'
const empty = { languages: [], comments: [], guestbook: [], history: [] }

let state = load()
const listeners = new Set()

function load() {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY) || '{}') }
  } catch {
    return { ...empty }
  }
}

function commit(next) {
  state = next
  localStorage.setItem(KEY, JSON.stringify(state))
  listeners.forEach((l) => l())
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useStore() {
  return useSyncExternalStore(subscribe, () => state)
}

const uid = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36)

function snapshot(kind, action, item) {
  return { id: uid(), kind, action, item, at: new Date().toISOString() }
}

const collectionFor = { language: 'languages', comment: 'comments', note: 'guestbook' }

export function addItem(kind, data) {
  const col = collectionFor[kind]
  const item = { ...data, id: uid(), createdAt: new Date().toISOString() }
  commit({
    ...state,
    [col]: [item, ...state[col]],
    history: [snapshot(kind, 'created', item), ...state.history],
  })
  return item
}

export function deleteItem(kind, id) {
  const col = collectionFor[kind]
  const item = state[col].find((x) => x.id === id)
  if (!item) return
  commit({
    ...state,
    [col]: state[col].filter((x) => x.id !== id),
    history: [snapshot(kind, 'deleted', item), ...state.history],
  })
}

export function restore(snap) {
  const col = collectionFor[snap.kind]
  const others = state[col].filter((x) => x.id !== snap.item.id)
  commit({
    ...state,
    [col]: [snap.item, ...others],
    history: [snapshot(snap.kind, 'restored', snap.item), ...state.history],
  })
}

// Seed languages plus the ones visitors added.
export function allLanguages(s) {
  return [...LANGUAGES, ...s.languages.map((l) => ({ ...l, community: true }))]
}

export function slugify(text) {
  return (
    text
      .toLowerCase()
      .normalize('NFD')
      .replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '') || 'language'
  )
}
