// Tipos comuns que podem ser compartilhados entre módulos
export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface ApiError {
  message: string
  code?: string
  details?: unknown
}

// Exemplo de tipo para entidades
export interface BaseEntity {
  id: string
  createdAt: string
  updatedAt: string
}

// Adicione aqui os tipos específicos do seu módulo
// export interface YourModuleType extends BaseEntity {
//   // propriedades específicas
// }

