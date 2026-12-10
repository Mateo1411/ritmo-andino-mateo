export type Role = 'admin' | 'invitado'
export interface User { id: number; usuario: string; rol: Role }
export type Kind = 'cursos' | 'instructores' | 'estudiantes'
export type Entry = { id: number; nombre: string; estilo?: string; horario?: string; cupos?: number; instructor_id?: number | null; instructor?: string | null; especialidad?: string; email?: string; nivel?: string }
