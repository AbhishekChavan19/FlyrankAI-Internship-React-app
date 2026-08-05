export interface Movie {
  Title: string
  Year: string
  imdbID: string
  Type: string
  Poster: string
}

export interface OmdbSearchResponse {
  Response: 'True' | 'False'
  Search?: Movie[]
  totalResults?: string
  Error?: string
}
