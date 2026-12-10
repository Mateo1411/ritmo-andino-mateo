import { useCallback, useEffect, useState, type FormEvent } from 'react'
import { api } from '../services/api'
import type { Entry, Kind } from '../interfaces'

const labels: Record<Kind, string> = { cursos: 'Cursos', instructores: 'Instructores', estudiantes: 'Estudiantes' }
const fields: Record<Kind, { key: string; label: string; type?: string }[]> = {
  cursos: [{ key: 'nombre', label: 'Nombre' }, { key: 'estilo', label: 'Estilo' }, { key: 'horario', label: 'Horario' }, { key: 'cupos', label: 'Cupos', type: 'number' }, { key: 'instructor_id', label: 'Instructor', type: 'select-instructor' }],
  instructores: [{ key: 'nombre', label: 'Nombre' }, { key: 'especialidad', label: 'Especialidad' }, { key: 'email', label: 'Correo', type: 'email' }],
  estudiantes: [{ key: 'nombre', label: 'Nombre' }, { key: 'email', label: 'Correo', type: 'email' }, { key: 'nivel', label: 'Nivel', type: 'select-nivel' }]
}
const empty = { nombre: '', estilo: '', horario: '', cupos: '20', instructor_id: '', especialidad: '', email: '', nivel: 'Inicial' }

export default function Records({ admin }: { admin: boolean }) {
  const [kind, setKind] = useState<Kind>('cursos')
  const [items, setItems] = useState<Entry[]>([])
  const [instructors, setInstructors] = useState<Entry[]>([])
  const [form, setForm] = useState<Record<string, string>>(empty)
  const [editing, setEditing] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const [records, teachers] = await Promise.all([api.list(kind), api.list('instructores')])
      setItems(records.items); setInstructors(teachers.items)
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudieron cargar los datos') }
    finally { setLoading(false) }
  }, [kind])
  useEffect(() => { void load() }, [load])
  function changeKind(next: Kind) { setKind(next); setForm({ ...empty }); setEditing(null); setMessage(''); setError('') }
  function edit(item: Entry) { setEditing(item.id); setForm({ ...empty, ...Object.fromEntries(fields[kind].map(f => [f.key, String(item[f.key as keyof Entry] ?? '')])) }); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  async function save(e: FormEvent) {
    e.preventDefault(); setError(''); setMessage('')
    const data = Object.fromEntries(fields[kind].map(f => [f.key, form[f.key]?.trim() ?? '']))
    if (Object.entries(data).some(([key, value]) => key !== 'instructor_id' && (value.length < (key === 'cupos' ? 1 : 2)))) { setError('Completa todos los campos obligatorios'); return }
    setSaving(true)
    try {
      if (editing) await api.update(kind, editing, data)
      else await api.create(kind, data)
      setMessage(editing ? 'Registro actualizado correctamente' : 'Registro creado correctamente')
      setEditing(null); setForm({ ...empty }); await load()
    } catch (err) { setError(err instanceof Error ? err.message : 'No se pudo guardar') }
    finally { setSaving(false) }
  }
  async function remove(item: Entry) {
    if (!window.confirm(`¿Eliminar ${item.nombre}?`)) return
    setError(''); setMessage('')
    try { await api.remove(kind, item.id); setMessage('Registro eliminado correctamente'); await load() }
    catch (err) { setError(err instanceof Error ? err.message : 'No se pudo eliminar') }
  }
  return <div className="container section records">
    <div className="intro"><span className="eyebrow">{admin ? 'PANEL DE LA ACADEMIA' : 'EXPLORA RITMO ANDINO'}</span><h1>{admin ? 'Administración' : 'Catálogo de la academia'}</h1><p>{admin ? 'Gestiona cursos, instructores y estudiantes.' : 'Consulta los registros disponibles. Tu cuenta es de solo lectura.'}</p></div>
    <div className="tabs" role="group" aria-label="Tipo de registros">{(['cursos','instructores','estudiantes'] as Kind[]).map(k => <button type="button" key={k} onClick={() => changeKind(k)} className={kind === k ? 'selected' : ''} aria-pressed={kind === k}>{labels[k]}</button>)}</div>
    {admin && <form className="card form record-form" onSubmit={save}><h2>{editing ? `Editar ${labels[kind].toLowerCase()}` : `Nuevo registro: ${labels[kind].toLowerCase()}`}</h2><div className="form-grid">{fields[kind].map(f => <div className="field" key={f.key}><label htmlFor={f.key}>{f.label}</label>
      {f.type === 'select-instructor' ? <select id={f.key} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}><option value="">Sin instructor</option>{instructors.map(i => <option value={i.id} key={i.id}>{i.nombre}</option>)}</select>
      : f.type === 'select-nivel' ? <select id={f.key} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}>{['Inicial','Intermedio','Avanzado'].map(n => <option key={n}>{n}</option>)}</select>
      : <input id={f.key} type={f.type || 'text'} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} required minLength={f.type === 'number' ? undefined : 2} min={f.type === 'number' ? 1 : undefined} max={f.type === 'number' ? 100 : undefined} maxLength={f.type === 'email' ? 120 : 100} />}</div>)}</div>
      <div className="actions"><button className="button" type="submit" disabled={saving}>{saving ? 'Guardando...' : editing ? 'Guardar cambios' : 'Crear registro'}</button>{editing && <button className="button secondary" type="button" onClick={() => { setEditing(null); setForm({ ...empty }) }}>Cancelar</button>}</div></form>}
    {message && <p className="message success" role="status">{message}</p>}{error && <p className="message error" role="alert">{error}</p>}
    <section aria-live="polite"><h2>{labels[kind]}</h2>{loading ? <p role="status">Cargando registros...</p> : items.length === 0 ? <p>No hay registros todavía.</p> : <div className="list">{items.map(item => <article className="card item" key={item.id}><div><h3>{item.nombre}</h3><p>{kind === 'cursos' ? `${item.estilo} · ${item.horario} · ${item.cupos} cupos${item.instructor ? ` · Instructor: ${item.instructor}` : ''}` : kind === 'instructores' ? `${item.especialidad} · ${item.email}` : `${item.nivel} · ${item.email}`}</p></div>{admin && <div className="actions"><button className="button secondary" onClick={() => edit(item)} type="button">Editar</button><button className="button danger" onClick={() => remove(item)} type="button">Eliminar</button></div>}</article>)}</div>}</section>
  </div>
}
